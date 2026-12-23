// Local preview that serves the repository the way GitHub Pages does, at / and at the project path.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const port = Number(process.env.PORT ?? 4510);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png',
};

createServer(async (request, response) => {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\/b2b-account-signal-enricher(?=\/)/, '');
  } catch {
    path = '/404.html';
  }
  const file = resolve(root, `.${path.endsWith('/') ? `${path}index.html` : path}`);
  const allowed = file.startsWith(root + sep) && !file.slice(root.length).includes(`${sep}.`);
  const body = allowed ? await readFile(file).catch(() => null) : null;
  response.writeHead(body ? 200 : 404, {
    'Content-Type': body ? (TYPES[extname(file)] ?? 'application/octet-stream') : TYPES['.html'],
    'Cache-Control': 'no-store',
  });
  response.end(body ?? (await readFile(resolve(root, '404.html')).catch(() => 'Not found')));
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/`));
