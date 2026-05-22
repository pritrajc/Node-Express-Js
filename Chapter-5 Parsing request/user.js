const fs = require('fs');
const { buffer } = require('stream/consumers');

const userRequestHandler = ( (req, res) => {
    console.log(req.url, req.method, req.method);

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
    } else if(req.url.toLowerCase() === "/submit-details" 
    && req.method == "POST"){
      const body=[];
      req.on('data', chunk => {
        console.log(chunk);
        body.push(chunk);
      })  
      req.on('end', ()=>{
        const fullBody = Buffer.concat(body).toString();
        console.log(fullBody);
        const parmas = new URLSearchParams(fullBody);
        // const bodyObject = {};
        // for(const [key,val] of parmas.entries()){
        //   bodyObject[key] = val;
        // }
        const bodyObject = Object.fromEntries(parmas);
        console.log(bodyObject);
        fs.writeFileSync('user.text', JSON.stringify(bodyObject));

      })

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

module.exports = userRequestHandler;