/*
 * server.js - starts CampusCare (no extra packages needed)
 * Run from the project folder:  npm start   (or  node backend/server.js)
 * Then open http://localhost:3000
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const handleApi = require('./routes');

const PORT = process.env.PORT || 3000;
const FRONTEND = path.join(__dirname, '..', 'frontend');
const readJSON = text => { try { return JSON.parse(text) || {}; } catch { return {}; } }; // bad JSON = empty body
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml' };

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);

  // 1) /api/... requests go to routes.js
  if (url.startsWith('/api/')) {
    let body = '';
    req.on('data', chunk => (body += chunk));
    return req.on('end', () => {
      let status, data;
      try {
        [status, data] = handleApi(req.method, url, readJSON(body), req.headers.authorization);
      } catch (err) {
        if (!err.status) console.error(err);
        [status, data] = [err.status || 500, { error: err.error || 'Something went wrong on the server' }];
      }
      res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
    });
  }

  // 2) everything else is a file from the frontend folder
  const file = path.join(FRONTEND, url === '/' ? 'index.html' : url);
  if (!file.startsWith(FRONTEND)) return res.writeHead(403).end();
  fs.readFile(file, (err, data) => err
    ? res.writeHead(404).end('Page not found')
    : res.writeHead(200, { 'Content-Type': `${TYPES[path.extname(file)] || 'text/plain'}; charset=utf-8` }).end(data));
}).listen(PORT, () => console.log(`CampusCare is running at http://localhost:${PORT}  (admin: Adminpanel@gmail.com / Admin123)`));
