import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentFile = fileURLToPath(import.meta.url);
const baseFolder = path.dirname(currentFile);

const app = express();
const port = Number(process.env.PORT) || 3000;
const owner = process.env.OWNER_NAME || 'Taylan Emre Timur';

const programmeCourses = [
  { id: 101, title: 'Introduction to Digital Media', credits: 3 },
  { id: 102, title: 'Visual Storytelling', credits: 3 },
  { id: 103, title: 'Audio and Video Production', credits: 4 },
  { id: 104, title: 'Interactive Media Design', credits: 4 },
  { id: 105, title: 'Media Ethics and Law', credits: 2 },
];

let servedRequests = 0;

const logRequest = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
};

const countRequest = (req, res, next) => {
  servedRequests += 1;
  next();
};

app.use(logRequest);
app.use(countRequest);
app.use(express.static(path.join(baseFolder, 'public')));

app.get('/hello', (req, res) => {
  res.type('text/plain').send(`Hello from ${owner}'s server`);
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send('User-agent: *\nDisallow: /api\nCrawl-delay: 1\n');
});

app.get('/old-page', (req, res) => {
  res.redirect(301, '/hello');
});

app.get('/api/courses', (req, res) => {
  res.json(programmeCourses);
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    nodeVersion: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  });
});

app.get('/api/headers', (req, res) => {
  res.json({
    'user-agent': req.get('User-Agent') || '',
    accept: req.get('Accept') || '',
  });
});

app.post('/api/subscribe', (req, res) => {
  res.status(201).json({ subscribed: true });
});

app.get('/api/admin', (req, res) => {
  res.status(403).json({ error: 'Forbidden' });
});

app.get('/api/stats', (req, res) => {
  res.json({ requestsServed: servedRequests });
});

app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ error: 'Not found' });
  } else {
    res.status(404).type('text/plain').send('Page not found');
  }
});

app.listen(port, () => {
  console.log(`Digital Media programme server listening on http://localhost:${port}`);
});
