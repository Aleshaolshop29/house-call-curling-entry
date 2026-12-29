// Local preview server for HOUSE CALL: node serve.ts
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const gameDir = join(dirname(fileURLToPath(import.meta.url)), 'game');
const mime = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
]);
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || '/', 'http://127.0.0.1').pathname;
  const file = resolve(gameDir, pathname === '/' ? 'index.html' : `.${pathname}`);
  if (!file.startsWith(gameDir + sep)) {
    response.writeHead(403).end('forbidden');
    return;
  }
  try {
    const data = await readFile(file);
    response.writeHead(200, { 'content-type': mime.get(extname(file)) || 'application/octet-stream' });
    response.end(data);
  } catch {
    response.writeHead(404).end('not found');
  }
});
server.listen(8082, () => console.log('HOUSE CALL preview http://localhost:8082'));
