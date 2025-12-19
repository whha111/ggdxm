const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Load environment variables from .env file if it exists
try {
  const envContent = fs.readFileSync('.env', 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join('=').trim();
      }
    }
  });
} catch (e) {
  console.log('No .env file found or error reading it');
}

const PORT = 3000;

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Handle API routes
  if (pathname.startsWith('/api/roast') || pathname.startsWith('/api/bazi')) {
    if (req.method === 'OPTIONS') {
      res.writeHead(200, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,OPTIONS,POST',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      res.end();
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });

      req.on('end', async () => {
        try {
          const data = JSON.parse(body);
          
          // Import the appropriate API handler
          const handlerFile = pathname.startsWith('/api/bazi') ? './api/bazi.js' : './api/roast.js';
          const handler = require(handlerFile).default;
          
          // Mock Vercel's request/response objects
          const mockReq = {
            method: 'POST',
            body: data,
            headers: req.headers
          };

          const mockRes = {
            statusCode: 200,
            headers: {},
            setHeader(name, value) {
              this.headers[name] = value;
            },
            status(code) {
              this.statusCode = code;
              return this;
            },
            json(data) {
              res.writeHead(this.statusCode, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                ...this.headers
              });
              res.end(JSON.stringify(data));
            },
            end() {
              res.writeHead(this.statusCode, this.headers);
              res.end();
            }
          };

          await handler(mockReq, mockRes);
        } catch (error) {
          console.error('API Error:', error);
          res.writeHead(500, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ 
            error: 'Internal server error',
            message: error.message 
          }));
        }
      });
      return;
    }
  }

  // Serve static files
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.join(__dirname, filePath);

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end('Server Error: ' + error.code);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}/`);
  console.log(`\n⚠️  PROOF OF SIN PROTOCOL ⚠️`);
  console.log(`\nPress Ctrl+C to stop\n`);
  
  if (!process.env.AI_API_KEY || process.env.AI_API_KEY === 'your_api_key_here') {
    console.log('⚠️  WARNING: AI_API_KEY not set!');
    console.log('Create a .env file with: AI_API_KEY=your_deepseek_api_key\n');
  }
});

