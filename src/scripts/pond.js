// The page is the surface of a pond: a small wave simulation on the GPU bends the picture,
// and a new picture arrives as one large ripple. Plain WebGL2, no library.
const quad = `#version 300 es
  out vec2 at; void main() { vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1); at = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
// r: height now, g: height one step before.
const waves = `#version 300 es
  precision highp float; in vec2 at; out vec4 o;
  uniform sampler2D last; uniform vec2 cell; uniform vec4 drops[8]; uniform float aspect;
  void main() {
    vec4 c = texture(last, at);
    float around = texture(last, at + vec2(cell.x, 0.0)).r + texture(last, at - vec2(cell.x, 0.0)).r
                 + texture(last, at + vec2(0.0, cell.y)).r + texture(last, at - vec2(0.0, cell.y)).r;
    float next = (around * 0.5 - c.g) * 0.986;
    for (int i = 0; i < 8; i++) {
      float d = length((at - drops[i].xy) * vec2(aspect, 1.0)) / drops[i].z;
      if (d < 1.0) next += drops[i].w * (0.5 + 0.5 * cos(d * 3.14159));
    }
    o = vec4(next, c.r, 0.0, 1.0);
  }`;
const surface = `#version 300 es
  precision highp float; in vec2 at; out vec4 o;
  uniform sampler2D water, before, after; uniform vec2 cell, origin; uniform vec4 fitBefore, fitAfter; uniform float aspect, spread;
  vec3 pic(sampler2D t, vec4 fit, vec2 p) { return texture(t, clamp(p * fit.xy + fit.zw, 0.001, 0.999)).rgb; }
  void main() {
    vec2 slope = vec2(texture(water, at + vec2(cell.x, 0.0)).r - texture(water, at - vec2(cell.x, 0.0)).r,
                      texture(water, at + vec2(0.0, cell.y)).r - texture(water, at - vec2(0.0, cell.y)).r);
    float shown = 1.0;
    if (spread < 1.0) {
      vec2 away = (at - origin) * vec2(aspect, 1.0);
      float d = length(away), far = length(vec2(aspect, 1.0)), edge = d - spread * (far + 0.25);
      slope += away / max(d, 0.001) * sin(edge * 46.0) * exp(-abs(edge) * 9.0) * 0.16 * min(spread * 5.0, 1.0) * (1.0 - spread);
      // The ring only bends the light. The pictures melt slowly, a little earlier where the ring starts.
      shown = smoothstep(0.0, 1.0, spread * 1.4 - d / far * 0.4);
    }
    vec2 p = at - slope * 0.09;
    vec3 c = shown < 1.0 ? mix(pic(before, fitBefore, p), pic(after, fitAfter, p), shown) : pic(after, fitAfter, p);
    o = vec4(c + clamp(dot(slope, vec2(-0.7, 0.7)) * 1.6, -0.18, 0.5) * vec3(0.75, 0.95, 1.0), 1.0);
  }`;

export function createPond(canvas, first, { rain = 1500 } = {}) {
  if (sessionStorage.getItem('slow')) throw new Error('This device was too slow for the water on the last page');
  // No graphics card: the still pictures are better than a slow pond.
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) throw new Error('WebGL2 float targets are missing');
  const card = gl.getExtension('WEBGL_debug_renderer_info');
  if (card && /swiftshader|llvmpipe|softpipe|basic render/i.test(gl.getParameter(card.UNMASKED_RENDERER_WEBGL))) throw new Error('WebGL runs in software');
  const program = (source) => {
    const p = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, quad], [gl.FRAGMENT_SHADER, source]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const at = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const name = gl.getActiveUniform(p, i).name.replace('[0]', '');
      at[name] = gl.getUniformLocation(p, name);
    }
    return { p, at };
  };
  const texture = () => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    return t;
  };
  const bind = (unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); };
  const target = () => ({ t: texture(), f: gl.createFramebuffer() });
  const step = program(waves), paint = program(surface);
  let a = target(), b = target();
  let ratio = Math.min(devicePixelRatio, 1.5);
  let cols = 1, aspect = 1, last = 0, clock = 0, nextRain = 0, since = 0, frames = 0, spread = 1, off = false;
  const rows = 260, drops = [], values = new Float32Array(32), pointer = [0.5, 0.4];
  let origin = [0.5, 0.4];

  const picture = (img) => {
    const it = { img, t: texture() };
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    return it;
  };
  // Same framing as object-fit: cover on the image underneath.
  const frame = (it) => {
    const pic = it.img.naturalWidth / it.img.naturalHeight;
    const w = Math.min(1, aspect / pic), h = Math.min(1, pic / aspect);
    const [x, y] = getComputedStyle(it.img).objectPosition.split(' ').map((p) => parseFloat(p) / 100);
    it.fit = [w, h, (1 - w) * x, (1 - h) * (1 - y)];
  };
  let before = picture(first), after = before;

  function fit() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
    aspect = w / h; cols = Math.round(rows * aspect);
    for (const { t, f } of [a, b]) {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, cols, rows, 0, gl.RG, gl.HALF_FLOAT, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    }
    frame(before); frame(after);
  }
  function wave() {
    // A drop bobs for a few beats, which is what makes several rings instead of one.
    for (let i = 0; i < 8; i++) {
      const d = drops[i];
      if (!d) { values.set([0, 0, 1, 0], i * 4); continue; }
      d.left = (d.left ?? d.life) - 1;
      values.set([d.x, d.y, d.size, d.force * Math.sin((d.life - d.left) * 0.42) * (d.left / d.life)], i * 4);
    }
    for (let i = drops.length - 1; i >= 0; i--) if (drops[i].left <= 0) drops.splice(i, 1);
    bind(0, a.t);
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.f);
    gl.uniform4fv(step.at.drops, values);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    [a, b] = [b, a];
  }
  // Too slow even with few pixels: back to the still pictures.
  function stop() {
    off = true;
    sessionStorage.setItem('slow', '1');
    canvas.classList.remove('ready');
    setTimeout(() => gl.getExtension('WEBGL_lose_context')?.loseContext(), 700);
  }
  function draw(time) {
    if (off) return;
    requestAnimationFrame(draw);
    const gap = time - last;
    last = time;
    if (gap > 2000 || !canvas.clientWidth || !before.fit) { since = 0; return; } // back from another tab, or motion is or was stopped
    // A slow screen card gets fewer pixels instead of a slow page.
    if (!since) { since = time + 1500; frames = 0; } // the page is still loading
    if (time > since) frames++;
    if (time - since > 1500) {
      if ((time - since) / frames > 28) {
        if (ratio < 0.6) return stop();
        ratio *= 0.7; fit();
      }
      since = time; frames = 0;
    }
    clock = Math.min(clock + gap, 50);
    if (time > nextRain) { drops.push({ x: Math.random(), y: Math.random(), size: 0.018, force: 0.07, life: 46 }); nextRain = time + rain * (0.4 + Math.random()); }
    // Fixed steps, so the water moves at one speed on every screen.
    gl.useProgram(step.p);
    gl.viewport(0, 0, cols, rows);
    gl.uniform2f(step.at.cell, 1 / cols, 1 / rows);
    gl.uniform1f(step.at.aspect, aspect);
    for (; clock >= 12; clock -= 12) wave();

    if (spread < 1) spread = Math.min(1, spread + gap / 1600); // just before the pictures underneath finish
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(paint.p);
    gl.viewport(0, 0, canvas.width, canvas.height);
    bind(0, a.t); bind(1, before.t); bind(2, after.t);
    gl.uniform1i(paint.at.before, 1); gl.uniform1i(paint.at.after, 2);
    gl.uniform2f(paint.at.cell, 1 / cols, 1 / rows);
    gl.uniform2fv(paint.at.origin, origin);
    gl.uniform4fv(paint.at.fitBefore, before.fit); gl.uniform4fv(paint.at.fitAfter, after.fit);
    gl.uniform1f(paint.at.aspect, aspect);
    gl.uniform1f(paint.at.spread, spread);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  const touch = (e, size, force, life, room) => {
    const r = canvas.getBoundingClientRect();
    pointer[0] = (e.clientX - r.left) / r.width; pointer[1] = 1 - (e.clientY - r.top) / r.height;
    if (drops.length < room) drops.push({ x: pointer[0], y: pointer[1], size, force, life });
  };
  addEventListener('pointermove', (e) => touch(e, 0.03, 0.05, 2, 6), { passive: true });
  addEventListener('pointerdown', (e) => touch(e, 0.03, 0.17, 80, 8), { passive: true });
  document.addEventListener('visibilitychange', () => { since = 0; });
  canvas.addEventListener('webglcontextlost', () => canvas.classList.remove('ready'));
  new ResizeObserver(fit).observe(canvas);
  fit();
  drops.push({ x: 0.7, y: 0.45, size: 0.035, force: 0.17, life: 90 });
  requestAnimationFrame((t) => { last = t; draw(t); });
  canvas.classList.add('ready');

  return {
    show(img) {
      if (off || img === after.img) return;
      if (before !== after) gl.deleteTexture(before.t);
      before = after;
      after = picture(img);
      frame(after);
      origin = [...pointer];
      spread = 0;
    },
  };
}
