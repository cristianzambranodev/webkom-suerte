import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import respimg from './respimg.mjs';

// Cambiar `site` por el dominio definitivo cuando se compre.
// respimg: agrega versiones -sm de las fotos para celular (ver respimg.json).
export default defineConfig({
  site: 'https://suerte.webkomagency.com',
  integrations: [sitemap(), respimg()],
  build: { inlineStylesheets: 'always' },
});
