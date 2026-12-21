// Turns an illustration into the surface of a pond: a small wave simulation on the GPU bends the picture.
import * as THREE from 'three';

const quad = 'varying vec2 uv_; void main() { uv_ = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
// r: height now, g: height one step before.
const waves = `
  varying vec2 uv_; uniform sampler2D last; uniform vec2 cell; uniform vec4 drops[8]; uniform float aspect;
  void main() {
    vec4 c = texture2D(last, uv_);
    float around = texture2D(last, uv_ + vec2(cell.x, 0.0)).r + texture2D(last, uv_ - vec2(cell.x, 0.0)).r
                 + texture2D(last, uv_ + vec2(0.0, cell.y)).r + texture2D(last, uv_ - vec2(0.0, cell.y)).r;
    float next = (around * 0.5 - c.g) * 0.986;
    for (int i = 0; i < 8; i++) {
      float d = length((uv_ - drops[i].xy) * vec2(aspect, 1.0)) / drops[i].z;
      if (d < 1.0) next += drops[i].w * (0.5 + 0.5 * cos(d * 3.14159));
    }
    gl_FragColor = vec4(next, c.r, 0.0, 1.0);
  }`;
const surface = `
  varying vec2 uv_; uniform sampler2D water; uniform sampler2D art; uniform vec2 cell; uniform vec2 cover; uniform vec2 focus;
  void main() {
    vec2 slope = vec2(texture2D(water, uv_ + vec2(cell.x, 0.0)).r - texture2D(water, uv_ - vec2(cell.x, 0.0)).r,
                      texture2D(water, uv_ + vec2(0.0, cell.y)).r - texture2D(water, uv_ - vec2(0.0, cell.y)).r);
    vec2 at = (uv_ - slope * 0.09) * cover + (1.0 - cover) * focus;
    float shine = clamp(dot(slope, vec2(-0.7, 0.7)) * 1.6, -0.18, 0.5);
    gl_FragColor = vec4(texture2D(art, clamp(at, 0.001, 0.999)).rgb + shine * vec3(0.75, 0.95, 1.0), 1.0);
  }`;

export function createPond(canvas, img, { rain = 0, area = canvas.parentElement } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const camera = new THREE.Camera();
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  plane.frustumCulled = false;
  const scene = new THREE.Scene().add(plane);
  const art = new THREE.Texture(img);
  const cell = { value: new THREE.Vector2() };
  const u = { last: { value: null }, cell, drops: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 1, 0)) }, aspect: { value: 1 } };
  const v = { water: { value: null }, art: { value: art }, cell, cover: { value: new THREE.Vector2(1, 1) }, focus: { value: new THREE.Vector2() } };
  const step = new THREE.ShaderMaterial({ vertexShader: quad, fragmentShader: waves, uniforms: u });
  const paint = new THREE.ShaderMaterial({ vertexShader: quad, fragmentShader: surface, uniforms: v });
  const options = { type: THREE.HalfFloatType, depthBuffer: false };
  let a = new THREE.WebGLRenderTarget(1, 1, options);
  let b = new THREE.WebGLRenderTarget(1, 1, options);
  const drops = [];
  let frame = 0, last = 0, clock = 0, nextRain = 0;

  function fit() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h || !img.naturalWidth) return;
    renderer.setSize(w, h, false);
    const rows = 260, cols = Math.round((rows * w) / h);
    a.setSize(cols, rows); b.setSize(cols, rows);
    cell.value.set(1 / cols, 1 / rows);
    u.aspect.value = w / h;
    // Same framing as object-fit: cover on the image underneath.
    const box = w / h, pic = img.naturalWidth / img.naturalHeight;
    v.cover.value.set(Math.min(1, box / pic), Math.min(1, pic / box));
    const [x, y] = getComputedStyle(img).objectPosition.split(' ').map((p) => parseFloat(p) / 100);
    v.focus.value.set(x, 1 - y);
  }
  function wave() {
    u.last.value = a.texture;
    plane.material = step;
    renderer.setRenderTarget(b);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    [a, b] = [b, a];
  }
  function draw(time) {
    frame = requestAnimationFrame(draw);
    clock = Math.min(clock + time - last, 50);
    last = time;
    if (rain && time > nextRain) { drops.push([Math.random(), Math.random(), 0.018, 0.07, 46]); nextRain = time + rain * (0.4 + Math.random()); }
    // Fixed steps, so the water moves at one speed on every screen.
    for (; clock >= 12; clock -= 12) {
      // A drop bobs for a few beats, which is what makes several rings instead of one.
      u.drops.value.forEach((slot, i) => {
        const d = drops[i];
        if (!d) return slot.set(0, 0, 1, 0);
        d.life = (d.life ?? d[4]) - 1;
        slot.set(d[0], d[1], d[2], d[3] * Math.sin((d[4] - d.life) * 0.42) * (d.life / d[4]));
      });
      for (let i = drops.length - 1; i >= 0; i--) if (drops[i].life <= 0) drops.splice(i, 1);
      wave();
    }
    v.water.value = a.texture;
    plane.material = paint;
    renderer.render(scene, camera);
  }

  const drop = (e, size, force, life) => {
    const r = canvas.getBoundingClientRect();
    if (drops.length < (life > 1 ? 8 : 6)) drops.push([(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, size, force, life]);
  };
  area.addEventListener('pointermove', (e) => drop(e, 0.03, 0.05, 2), { passive: true });
  area.addEventListener('pointerdown', (e) => drop(e, 0.03, 0.17, 80), { passive: true });
  img.addEventListener('load', () => { art.dispose(); art.needsUpdate = true; fit(); });
  art.needsUpdate = true;
  fit();
  new ResizeObserver(fit).observe(canvas);
  drops.push([0.7, 0.55, 0.035, 0.17, 90]);
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(draw); }
  }).observe(canvas);
  canvas.classList.add('ready');
}
