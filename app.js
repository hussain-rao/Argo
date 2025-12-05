const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello! My first ArgoCD deployment! Version 1.0\n');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
