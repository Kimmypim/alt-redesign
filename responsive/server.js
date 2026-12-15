const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const SHARED_ASSETS = path.resolve(ROOT, '..', 'assets');

const server = http.createServer((req, res) => {
  const [urlPath, query] = (req.url || '/').split('?');
  const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  let filePath = path.resolve(ROOT, relPath);

  // Share root ../assets/ folder when running responsive/server.js standalone
  if (relPath === 'assets' || relPath.startsWith('assets/')) {
    filePath = path.resolve(ROOT, '..', relPath);
  }

  if (!filePath.startsWith(ROOT) && !filePath.startsWith(SHARED_ASSETS)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Redirect legacy root /<page>.html URLs -> /pages/<page>.html
      if (/^[^/\\]+\.html$/i.test(relPath)) {
        const paged = path.resolve(ROOT, 'pages', relPath);
        if (fs.existsSync(paged)) {
          const loc = `/pages/${relPath}${query ? '?' + query : ''}`;
          res.writeHead(302, { Location: loc });
          res.end();
          return;
        }
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Local:   http://localhost:${PORT}`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`Network: http://${net.address}:${PORT}`);
      }
    }
  }
});
