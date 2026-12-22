import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../..');
const T = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
export function serve(port, mounts, headers) {
  const m = Object.assign({ '/lab/': path.join(root, 'tests/gpu/'), '/static/': path.join(root, 'web/') }, mounts);
  return new Promise(r => { const s = http.createServer((q, a) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    const k = Object.keys(m).sort((x, y) => y.length - x.length).find(k => u.startsWith(k));
    let f = k && path.join(m[k], u.slice(k.length)); if (f && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f || !f.startsWith(m[k]) || !fs.existsSync(f)) { a.writeHead(404); return a.end('404'); }
    a.writeHead(200, Object.assign({ 'content-type': T[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store', 'cross-origin-opener-policy': 'same-origin', 'cross-origin-embedder-policy': 'require-corp', 'cross-origin-resource-policy': 'same-origin' }, headers));
    fs.createReadStream(f).pipe(a);
  }); s.listen(port, () => r(s)); });
}
