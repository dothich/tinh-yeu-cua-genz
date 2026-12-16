import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const HOST = '127.0.0.1';
const BASE_PORT = 5179;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  console.error('[LOI] Chua tim thay thu muc dist/. Hay chay "npm run build" truoc!');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const reqUrl = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST_DIR, reqUrl === '/' ? 'index.html' : decodeURIComponent(reqUrl));

  // Bảo vệ path traversal
  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(filePath).pipe(res);
});

function startServer(port) {
  server.once('error', (err) => {
    if (err && err.code === 'EADDRINUSE' && port < BASE_PORT + 20) {
      startServer(port + 1);
    } else {
      console.error('[LOI KHOI DONG SERVER]:', err);
      process.exit(1);
    }
  });

  server.listen(port, HOST, () => {
    const url = `http://${HOST}:${port}/`;
    console.log('============================================================');
    console.log('  TINH YEU CUA GENZ - TAP 1: TIN HIEU MAT TICH');
    console.log(`  Server da san sang tai: ${url}`);
    console.log('  (Giu cua so nay mo trong luc choi game. Dong cua so de tat.)');
    console.log('============================================================');

    if (process.argv.includes('--open')) {
      exec(`start "" "${url}"`);
    }
  });
}

startServer(BASE_PORT);
