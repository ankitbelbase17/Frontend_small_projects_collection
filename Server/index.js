

const express = require("express");
const app = express();

app.get("/" , (req ,res)=>{
  res.send("Hey you are in the home page")
});
app.get("/about" , (req ,res)=>{
  res.send("you are in the about page")
});

app.listen(8000 , ()=>{console.log("Server Started")});
