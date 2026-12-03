import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Change `site` to your final domain before deploying.
export default defineConfig({
  site: 'https://ksmsystems.tech',
  vite: { plugins: [tailwindcss()] },
});
