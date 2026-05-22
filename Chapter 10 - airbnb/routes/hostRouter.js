// External Module
const express = require('express');
const hostRouter =express.Router();

hostRouter.get("/add-home" ,(req,res,next) => {
 
  res.send(
    `<h1>Register Your Home Here.</h1>
     <form action="/host/add-home" method="POST">
      <input type="text" name="houseName" placeholder="Entre your name of your House" />
      <input type="submit" />
     </form>
    `);
});

hostRouter.post("/add-home" ,(req,res,next) => {
  console.log(req.body)
  res.send(
    `<h1>Home Register Successfully</h1>
     <a href="/">Go to Home</a>
    `);
});

module.exports = hostRouter;