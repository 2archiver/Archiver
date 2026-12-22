/* A static host that behaves like GitHub Pages: the built site under /Archiver/, no
   isolation headers of its own (the service worker adds them). */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
export function serve(port, root) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (!p.startsWith('/Archiver/')) { res.writeHead(404); res.end(); return; }
    p = p.slice('/Archiver'.length); if (p.endsWith('/')) p += 'index.html';
    const extra = p === '/__unpaced.js' && new URL('./unpaced.js', import.meta.url).pathname;
    const file = extra || path.join(root, p);
    if ((!extra && !file.startsWith(root + path.sep)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(port, () => ok(server)));
}
