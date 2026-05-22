const http = require('http');
const userRequestHandler = require('./user');

const server = http.createServer(userRequestHandler);

const port = 3001;
server.listen(port, () => {
  console.log(`server running at http://localhost:${port} `);
})
