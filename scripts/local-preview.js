import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

function filePathFor(pathname) {
  let decodedPath;
  try { decodedPath = decodeURIComponent(pathname); }
  catch { return null; }
  if (decodedPath === '/') return resolve(root, 'index.html');
  const relative = decodedPath.startsWith('/src/')
    ? decodedPath.slice(1)
    : decodedPath.startsWith('/audio/')
      ? `public${decodedPath}`
      : `public/${decodedPath.slice(1)}`;
  const target = resolve(root, relative);
  return target === root || target.startsWith(root + sep) ? target : null;
}

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }
  const pathname = new URL(req.url || '/', 'http://localhost').pathname;
  const target = filePathFor(pathname);
  if (!target) {
    res.writeHead(404);
    return res.end('Not found');
  }
  try {
    const body = await readFile(target);
    res.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': contentTypes[extname(target)] || 'application/octet-stream',
    });
    return req.method === 'HEAD' ? res.end() : res.end(body);
  } catch {
    res.writeHead(404);
    return res.end('Not found');
  }
});

const port = Number(process.env.PORT || 4173);
server.listen(port, '127.0.0.1', () => console.log(`Local preview running at http://127.0.0.1:${port}/`));
