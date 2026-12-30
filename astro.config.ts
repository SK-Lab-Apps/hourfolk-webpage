import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DOMAIN } from './src/config';
import { PAGES } from './src/content/plan';

/**
 * The day each page's words last changed, for the sitemap: from src/content/plan.ts for the pages
 * written as code, and from each content file's own `dateModified` for guides and timer pages. A page
 * with no date here fails scripts/check-dist.ts: the sitemap carries real dates, not the day of the build.
 */
function readModified(): Map<string, string> {
  const dates = new Map<string, string>();
  for (const [path, page] of Object.entries(PAGES)) dates.set(`${DOMAIN}${path === '/' ? '' : path}`, page.modified);
  for (const [folder, route] of [
    ['guides', 'learn'],
    ['timers', 'timer'],
  ] as const) {
    const dir = join(process.cwd(), 'src', 'content', folder);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.mdx') || file.startsWith('_')) continue;
      const date = readFileSync(join(dir, file), 'utf8').match(/^dateModified:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
      if (date) dates.set(`${DOMAIN}/${route}/${file.replace(/\.mdx$/, '')}`, date);
    }
  }
  return dates;
}
const modified = readModified();
const noindex = new Set(Object.entries(PAGES).filter(([, page]) => page.noindex).map(([path]) => `${DOMAIN}${path}`));
const bare = (url: string) => url.replace(/\/$/, '');

export default defineConfig({
  site: DOMAIN,
  // Lower-case addresses with no trailing slash: /privacy is privacy.html, served as /privacy by the host.
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !noindex.has(bare(page)),
      serialize(item) {
        const url = bare(item.url);
        return { ...item, url: url === DOMAIN ? `${DOMAIN}/` : url, lastmod: modified.get(url) };
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true },
});
