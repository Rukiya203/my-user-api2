const http = require('node:http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  // Log incoming request
  console.log(`Received ${req.method} request for ${req.url}`);

  // Only allow GET method
  if (req.method !== 'GET') {
    res.statusCode = 405; // Method Not Allowed
    res.setHeader('Content-Type', 'text/plain');
    res.end('Method Not Allowed\n');
    return;
  }

  // Handle /get-data
  if (req.url === '/get-data') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'ADO ATHAL BN' }));
    return;
  }

  // Handle root or other paths
  if (req.url === '/' || req.url === '') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Server is running. Use /get-data for JSON response.\n');
    return;
  }

  // Any other URL → 404
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Not Found\n');
});

// Start the server
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log(`Try: http://${hostname}:${port}/get-data`);
});