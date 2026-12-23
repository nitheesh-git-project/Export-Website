// Small local server: http://localhost:4173/fourfold/ and http://localhost:4173/malnad-coast/
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';

const root = join(import.meta.dirname, 'dist'), port = process.env.PORT || 4173;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mp4': 'video/mp4', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
http.createServer((req, res) => {
  let f = join(root, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(root) || !existsSync(f)) { res.writeHead(404); return res.end('Not found'); }
  const size = statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  const from = m ? +m[1] : 0, to = m && m[2] ? +m[2] : size - 1;
  res.writeHead(m ? 206 : 200, { 'content-type': types[extname(f)] || 'application/octet-stream', 'content-length': to - from + 1, 'accept-ranges': 'bytes', ...(m && { 'content-range': `bytes ${from}-${to}/${size}` }) });
  createReadStream(f, { start: from, end: to }).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/fourfold/  http://localhost:${port}/malnad-coast/`));
