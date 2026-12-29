const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
  '.mov': 'video/quicktime',
  '.mp4': 'video/mp4'
};

const server = http.createServer((req, res) => {
  // Parse request URL
  let filePath = req.url === '/' ? '/index.html' : req.url;
  
  // Strip query parameters (like ?nocache=...)
  filePath = filePath.split('?')[0];
  if (filePath.length > 1 && filePath.endsWith('/')) {
    filePath = filePath.slice(0, -1);
  }
  if (filePath === '/') {
    filePath = '/index.html';
  }
  
  let absolutePath = path.join(__dirname, filePath);
  
  // Guard against directory traversal
  if (!absolutePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const serveNotFound = () => {
    const notFoundPath = path.join(__dirname, '404.html');
    fs.stat(notFoundPath, (nfErr, nfStats) => {
      if (!nfErr && nfStats.isFile()) {
        res.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate'
        });
        fs.createReadStream(notFoundPath).pipe(res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      }
    });
  };

  const resolveAndServe = (targetPath) => {
    fs.stat(targetPath, (err, stats) => {
      if (!err && stats.isFile()) {
        const ext = path.extname(targetPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': contentType,
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate'
        });
        fs.createReadStream(targetPath).pipe(res);
        return;
      }
      if (!path.extname(targetPath)) {
        const htmlPath = `${targetPath}.html`;
        if (htmlPath.startsWith(__dirname)) {
          fs.stat(htmlPath, (htmlErr, htmlStats) => {
            if (!htmlErr && htmlStats.isFile()) {
              res.writeHead(200, {
                'Content-Type': MIME_TYPES['.html'],
                'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate'
              });
              fs.createReadStream(htmlPath).pipe(res);
            } else {
              serveNotFound();
            }
          });
          return;
        }
      }
      serveNotFound();
    });
  };

  resolveAndServe(absolutePath);
});

server.listen(PORT, () => {
  console.log(`Local static server is running at http://localhost:${PORT}/`);
});
