/**
 * serve.mjs — serves the app's exported web build to the screenshot driver, on
 * this machine only, and stands in for the one thing a phone gives the app that
 * a browser does not: its safe areas.
 *
 *   node scripts/app-screens/serve.mjs <the exported build> [port]
 *
 * The app is a single page: any path without a file gets index.html.
 *
 * The safe areas. On an iPhone the app is told how much of the screen the
 * Dynamic Island and the home bar take, and keeps its controls clear of them.
 * In a browser the router library the app is built on hands it zeros, always
 * (expo-router's SafeAreaProvider for the web), so every control sits against
 * the top edge, where a phone frame's round corners cut into it. Here the one
 * place that says zero is given the figures of the 6.9-inch iPhone the
 * screenshots are sized for: 62 points at the top, 34 at the bottom, on a
 * screen of 440 by 956. The build on disk is not changed; the text is swapped
 * as it is served. If the library ever words that line differently, this stops
 * and says so, so that nobody takes screenshots with the controls in the wrong
 * place without knowing.
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(process.argv[2] ?? '');
const port = Number(process.argv[3] ?? 8123);
if (!process.argv[2] || !fs.existsSync(path.join(root, 'index.html'))) {
  console.error('usage: node scripts/app-screens/serve.mjs <the exported build> [port]');
  process.exit(2);
}

const ZERO = 'Object.freeze({top:0,right:0,bottom:0,left:0}),u=Object.freeze({x:0,y:0,width:0,height:0})';
const PHONE = 'Object.freeze({top:62,right:0,bottom:34,left:0}),u=Object.freeze({x:0,y:0,width:440,height:956})';

/** The one script that holds the zeros, with the phone's figures in their place. */
const scripts = path.join(root, '_expo', 'static', 'js', 'web');
const holders = fs.readdirSync(scripts).filter((file) => file.endsWith('.js') && fs.readFileSync(path.join(scripts, file), 'utf8').split(ZERO).length === 2);
if (holders.length !== 1) {
  console.error(`The line that gives the app its safe areas was found in ${holders.length} scripts of the build, not in one: the router library has changed. Read expo-router's SafeAreaProvider for the web again before taking screenshots.`);
  process.exit(1);
}
const holder = path.join(scripts, holders[0]);
const withSafeAreas = fs.readFileSync(holder, 'utf8').replace(ZERO, PHONE);

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4' };

http
  .createServer((request, response) => {
    const asked = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = path.join(root, asked);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, 'index.html');
    response.writeHead(200, { 'content-type': types[path.extname(file).toLowerCase()] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    if (file === holder) response.end(withSafeAreas);
    else fs.createReadStream(file).pipe(response);
  })
  .listen(port, '127.0.0.1', () => console.log(`serving ${root} on http://localhost:${port}/ (process ${process.pid}), with an iPhone's safe areas`));
