// Minimal local development server. It serves only the files listed here.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = {
  '/': ['index.html', 'text/html'],
  '/src/app.js': ['src/app.js', 'text/javascript'],
  '/src/tasks.js': ['src/tasks.js', 'text/javascript'],
  '/src/style.css': ['src/style.css', 'text/css'],
};
const port = process.env.PORT || 3000;

createServer(async (req, res) => {
  const file = files[req.url.split('?')[0]];
  if (!file) {
    res.writeHead(404).end('Not found');
    return;
  }
  const body = await readFile(new URL(file[0], import.meta.url));
  res.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8` }).end(body);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
