
const sumHandler = (req, res) => {
  console.log("Sum Handler",req.url);
  let body = [];
  req.on('data', (chunk) => body.push(chunk)); 
  req.on('end', () => {
    body = Buffer.concat(body).toString();
    const params = new URLSearchParams(body);
    const bodyObj = Object.fromEntries(params);
    const result = Number(bodyObj.first) + Number(bodyObj.second);
    console.log(result)
    res.setHeader("Content-Type", "text/html");
  res.write(`
        <html> 
          <head><title>Practice Set </title><head>
        <body>
        <h1> Result: ${result} </h1>
        </body>
        </html>
      `);
    return res.end();
  });
    
}


exports.sumHandler = sumHandler;