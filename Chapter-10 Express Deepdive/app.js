// core Module
const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.use( (req,res,next) =>{
  console.log("First Dummy MiddleWare",req.url,req.method);
  next();
})

app.use( (req,res,next) =>{
  console.log("Second Dummy MiddleWare",req.url,req.method);
  next();
})

// app.use( (req,res,next) =>{
//   console.log("Third MiddleWare",req.url,req.method);
//   res.send('<h1>Welcome to complete Coding</h1>');
// })

app.get("/", (req,res,next) =>{
  console.log("Handling / for get",req.url,req.method);
  res.send(`<h1>Welcome to complete Coding</h1>`);
})

app.get("/contact-us", (req,res,next) =>{
  console.log("Handling /contact-us for get",req.url,req.method);
  res.send(`
    <h1>Please give you detail</h1>
    <form action="/contact-us" method="POST" >
      <input type="text" name="name" placeholder="Entre your name" />
      <input type="email" name="email" placeholder="Entre your Email" />
      <input type="Submit" />
    </form>
    `);
});

app.post("/contact-us", (req,res,next) => {
  console.log("firts handling  /contact-us for Post ",req.url,req.method, req.body);
  next();
})

app.use(bodyParser.urlencoded());

app.post("/contact-us", (req,res,next) => {
  console.log("Handling /contact-us for Post ",req.url,req.method, req.body);
  res.send('<h1> We will contact you shortly </h1>')
})

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on  http://localhost:${PORT}`);
})