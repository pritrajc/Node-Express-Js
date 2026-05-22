const http = require('http');

const server = http.createServer( (req, res) => {
  console.log(req.url, req.method);
  if(req.url === '/home'){
    res.write('<h1>Welcome to Home</h1>')
    return res.end();
  }else if(req.url === '/men'){
    res.write('<h1>Welcome to Men</h1>')
     return res.end();
  }else if(req.url === '/women'){
    res.write('<h1>Welcome to Women</h1>')
     return res.end();
  }else if(req.url === '/kids'){
    res.write('<h1>Welcome to Kids</h1>')
     return res.end();
  }else if(req.url === '/cart'){
    res.write('<h1>Welcome to Cart</h1>')
     return res.end();
  }

  res.write(`
    <html lang="en">
<head>
    <title>Document</title>
</head>
<body>
  <head>
    <nav>
      <ul>
        <li><a href="/home">HOME</a></li>
        <li><a href="/men">MEN</a></li>
        <li><a href="/women">WOMEN</a></li>
        <li><a href="/kids">KIDS</a></li>
        <li><a href="/cart">CART</a></li>
      </ul>
    </nav>
  </head>
</body>
</html>
    `)
    res.end();
})

server.listen(3000, ()=>{
  console.log('server running on the server http:/localhost:3000')
})