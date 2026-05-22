const http = require('http');
const fs = require('fs');

const server = http.createServer( (req, res) => {
    console.log(req.url, req.method, req.headers);

    if(req.url === '/'){
      res.setHeader('Context-type', 'text/html');
    res.write('<html>');
    res.write('<head><title> Pritraj Chaudhary </title></head>');
    res.write('<body><h1> Entre Your Detail </h1>');

    res.write('<form action="/submit-details" method="POST">')
    res.write('<input type="text" name="username" placeholder="Username"><br>');
    res.write('<label for="male">Male</label>')
    res.write('<input type="radio" id="male" name="gender" value="male" />')
    res.write('<label for="female">Female</label>')
    res.write('<input type="radio" id="female" name="gender" value="female" />')
    res.write('<br><input type="submit" value="Submit">')
    res.write('</form>')

    res.write('</body>');
    res.write('</html>');
    return res.end();
    } else if(req.url.toUpperCase() === "/submit-details" && req.method == "POST"){
      fs.writeFileSync('user.text', 'Pritraj Chaudhary');
      res.statusCode =302;
      res.setHeader('location', '/');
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
