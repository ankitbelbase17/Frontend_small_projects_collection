const express = require('express')
const http = require('http')
const path = require('path')
 const app = express()
 const server = http.createServer(app)
 const {Server} = require("socket.io")
 const io = new Server(server)

 
 app.use( express.static(path.resolve('./public')))
 app.get('/' , (req ,res) =>{
  res.sendFile(path.resolve(__dirname, 'public' ,'index.html'))
 })

 //socket.io
 io.on('connection' , (socket) =>{
  console.log("A new user is connected" , socket.id)
  socket.on('user-message' , message =>{
    console.log(message)
    io.emit('server-message' , message)
  })
 })


 server.listen(9001 , () => console.log("server started at port 9001"))