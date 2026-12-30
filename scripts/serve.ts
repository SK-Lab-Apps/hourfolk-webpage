/**
 * serve.ts — a small static server for dist/ that behaves like the host:
 * /privacy serves privacy.html, a trailing slash is redirected away, an
 * unknown path gets 404.html with a 404 status, and every response carries the
 * headers that vercel.json sets, the Content-Security-Policy among them. So
 * the Chrome checks run against what production will really send.
 *
 *   bun scripts/serve.ts [port]        # also `bun run preview`
 *
 * The other scripts import `startServer` and stop it when they are done.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, sep } from 'node:path';
import { DIST, REPO } from './lib/repo';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.wav': 'audio/wav',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};
const TEXTUAL = /\.(html|css|js|mjs|json|svg|xml|txt|webmanifest)$/;

type Rule = { source: string; headers: { key: string; value: string }[] };
type HostConfig = { headers?: Rule[]; rewrites?: { source: string; destination: string }[] };
const host = JSON.parse(readFileSync(join(REPO, 'vercel.json'), 'utf8')) as HostConfig;
/** vercel.json writes its paths as "/fonts/(.*)": the same thing as a regular expression. */
const rules = (host.headers ?? []).map((rule) => ({ test: new RegExp(`^${rule.source}$`), headers: rule.headers }));
const rewrites = new Map((host.rewrites ?? []).map((rewrite) => [rewrite.source, rewrite.destination]));

function resolveFile(pathname: string): { file: string; status: number } {
  let path = decodeURIComponent(pathname);
  if (path.endsWith('/') && path !== '/') return { file: '', status: 308 };
  path = rewrites.get(path) ?? path;
  if (path === '/') path = '/index.html';
  const direct = join(DIST, ...path.split('/'));
  // Nothing outside dist/ is ever served.
  if (direct !== DIST && !direct.startsWith(DIST + sep)) return { file: join(DIST, '404.html'), status: 404 };
  if (existsSync(direct) && statSync(direct).isFile()) return { file: direct, status: 200 };
  if (existsSync(direct + '.html')) return { file: direct + '.html', status: 200 };
  if (existsSync(join(direct, 'index.html'))) return { file: join(direct, 'index.html'), status: 200 };
  return { file: join(DIST, '404.html'), status: 404 };
}

export function startServer(port: number) {
  if (!existsSync(join(DIST, 'index.html'))) throw new Error('dist/ is missing: run `bun run build` first');
  return Bun.serve({
    port,
    async fetch(request: Request) {
      const url = new URL(request.url);
      const { file, status } = resolveFile(url.pathname);
      if (status === 308) return new Response(null, { status: 308, headers: { location: url.pathname.replace(/\/+$/, '') + url.search } });
      const headers: Record<string, string> = { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' };
      for (const rule of rules) if (rule.test.test(url.pathname)) for (const header of rule.headers) headers[header.key.toLowerCase()] = header.value;
      // Text is compressed, as the host does, so a local Lighthouse run weighs what production will send.
      if (TEXTUAL.test(file) && (request.headers.get('accept-encoding') ?? '').includes('gzip')) {
        const body = Bun.gzipSync(new Uint8Array(await Bun.file(file).arrayBuffer()));
        return new Response(body, { status, headers: { ...headers, 'content-encoding': 'gzip', vary: 'accept-encoding' } });
      }
      return new Response(Bun.file(file), { status, headers });
    },
  });
}

if (import.meta.main) {
  const port = Number(process.argv[2] ?? process.env.PORT ?? 4321);
  startServer(port);
  console.log(`[serve] dist/ on http://localhost:${port}, with the headers of vercel.json`);
}
