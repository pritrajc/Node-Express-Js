
// External Module
const express = require('express');

// Local Module
const requestHandler = require('./user');

const app = express();

app.use("/", (req,res,next) => {
  console.log("Came in first middleware",req.url,req.method);
  next();
});

app.use("/submit-details", (req,res,next) => {
  console.log("Came in second middleware",req.url,req.method);
  res.send("<h1> welcom to full stack development </h1>");
});


const port = 3002;
app.listen(port, () => {
  console.log(`server running at http://localhost:${port} `);
})
