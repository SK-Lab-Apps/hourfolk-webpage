import type { APIRoute } from 'astro';
import { DOMAIN } from '@/config';

// Nothing is disallowed: a page that should stay out of search says so itself, with a noindex tag
// that a crawler has to be able to fetch the page to see.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
