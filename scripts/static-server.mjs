import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const root = path.join(process.cwd(), 'out');

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm'
};

function resolvePath(url = '/') {
  const safePath = decodeURIComponent(url.split('?')[0] ?? '/').replace(/^\/+/, '');
  const filePath = path.join(root, safePath);

  if (!filePath.startsWith(root)) {
    return path.join(root, '404.html');
  }

  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    return path.join(filePath, 'index.html');
  }

  if (existsSync(filePath)) {
    return filePath;
  }

  const htmlPath = `${filePath}.html`;
  if (existsSync(htmlPath)) {
    return htmlPath;
  }

  return path.join(root, '404.html');
}

createServer((request, response) => {
  const filePath = resolvePath(request.url);
  const extension = path.extname(filePath);

  response.setHeader('Content-Type', contentTypes[extension] ?? 'application/octet-stream');
  response.statusCode = path.basename(filePath) === '404.html' && request.url !== '/404.html' ? 404 : 200;
  createReadStream(filePath).pipe(response);
}).listen(port, host, () => {
  console.log(`Serving static portfolio at http://${host}:${port}`);
});
