/* Runs after astro build. Writes robots.txt and llms.txt into dist/ from the
   same config the pages use. */
import { writeFileSync } from 'node:fs';
import { buildRobots, buildLlmsTxt } from '@iandolan/astro-sitemap';
import { SITE } from '../src/config.js';

const site = SITE.domain;

/* 'block-training' blocks AI training crawlers (GPTBot, Google-Extended,
   ClaudeBot) while keeping AI search crawlers, which are how you get cited in
   answers. Use 'allow' or 'block' to move that line. */
writeFileSync('dist/robots.txt', buildRobots({ site, ai: 'block-training' }));

writeFileSync(
  'dist/llms.txt',
  buildLlmsTxt({
    site,
    name: SITE.name,
    summary: SITE.tagline,
    sections: [
      {
        title: 'Pages',
        links: [{ title: 'Home', url: '/', note: SITE.tagline }],
      },
    ],
  })
);

console.log('postbuild: wrote dist/robots.txt and dist/llms.txt');
