const express = require("express");
const {connectMongoDb} = require("./connection")
const {logReqRes} = require("./middlewares")

const userRouter = require("./routes/user")
connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-1").then(()=>{
  console.log("MongoDb connected successfully")
})

const app = express();
const port = 8000;

app.use(logReqRes('log.txt'));
app.use(express.urlencoded({extended:false}))
app.use("/user" , userRouter);
app.listen(port , ()=>{console.log("Server has started!!")});



  
