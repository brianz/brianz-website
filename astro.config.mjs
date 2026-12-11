// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://brianz.bz',
  output: 'static',
  integrations: [svelte(), sitemap()],
});
