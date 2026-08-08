import { defineConfig } from 'astro/config';
import { SITE } from './src/config.js';

export default defineConfig({
  site: SITE.domain,
});
