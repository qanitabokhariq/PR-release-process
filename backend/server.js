// API and static file server. Tasks live in memory and reset on restart.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { addTask, toggleTask, removeTask } from './tasks.js';

const files = {
  '/': ['index.html', 'text/html'],
  '/app.js': ['app.js', 'text/javascript'],
  '/style.css': ['style.css', 'text/css'],
};
const port = process.env.PORT || 3000;
let tasks = [];

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
}

async function readTitle(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 10_000) throw new Error('Request is too large');
  }
  const title = JSON.parse(body)?.title;
  if (typeof title !== 'string') throw new Error('Task title is required');
  return title;
}

async function handle(req, res) {
  const path = req.url.split('?')[0];

  if (path === '/api/tasks' && req.method === 'GET') return sendJson(res, 200, tasks);

  if (path === '/api/tasks' && req.method === 'POST') {
    try {
      const title = await readTitle(req);
      tasks = addTask(tasks, title);
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
    return sendJson(res, 201, tasks.at(-1));
  }

  const id = path.match(/^\/api\/tasks\/([\w-]+)$/)?.[1];
  if (id && ['PATCH', 'DELETE'].includes(req.method)) {
    if (!tasks.some((t) => t.id === id)) return sendJson(res, 404, { error: 'Task not found' });
    tasks = req.method === 'PATCH' ? toggleTask(tasks, id) : removeTask(tasks, id);
    return sendJson(res, 200, tasks);
  }

  const file = req.method === 'GET' && files[path];
  if (!file) return sendJson(res, 404, { error: 'Not found' });
  const content = await readFile(new URL(`../frontend/${file[0]}`, import.meta.url));
  res.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8` }).end(content);
}

createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error);
    if (!res.headersSent) sendJson(res, 500, { error: 'Server error' });
  });
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
