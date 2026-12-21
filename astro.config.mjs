import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yassinejemmali.me',
  // Phones and PCs from about 2020 on: keeps the plain CSS values written before the newer ones.
  vite: { build: { target: ['chrome87', 'safari14', 'firefox85'], cssTarget: ['chrome87', 'safari14', 'firefox85'] } },
});
