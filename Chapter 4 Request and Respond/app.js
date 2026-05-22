const http = require('http');

const server = http.createServer( (req, res) => {
    console.log(req.url, req.method, req.headers);

    if(req.url === '/'){
      res.setHeader('Context-type', 'text/html');
    res.write('<html>');
    res.write('<head><title> Pritraj Chaudhary </title></head>');
    res.write('<body><h1> Welcome to Home </h1></body>');
    res.write('</html>');
    return res.end();
    } else if(req.url === '/products'){
    res.setHeader('Context-type', 'text/html');
    res.write('<html>');
    res.write('<head><title> Pritraj Chaudhary </title></head>');
    res.write('<body><h1> Product Page </h1></body>');
    res.write('</html>');
    return res.end();
    }

    res.setHeader('Context-type', 'text/html');
    res.write('<html>');
    res.write('<head><title> Pritraj Chaudhary </title></head>');
    res.write('<body><h1> Welcome to web Page </h1></body>');
    res.write('</html>');
    res.end();
});

const port = 3000;
server.listen(port, () => {
  console.log(`server running at http://localhost:${port} `);
})
