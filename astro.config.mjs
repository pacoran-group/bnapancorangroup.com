// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bnapancorangroup.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap({ customPages: ['https://bnapancorangroup.com/opening/'] })],
  vite: {
    plugins: [tailwindcss()],
  },
});
