const express = require('express')
const app = express()
const fs = require('fs')
const status = require('express-status-monitor')
const zlib = require('node:zlib')

app.use(status())
app.get('/' , (req , res)=>{
  // const stream = fs.createReadStream('./sample.txt' , "utf-8")
  // stream.on('data' , (chunk) => res.write(chunk))
  // stream.on('end' , () => res.end())
  fs.readFile('./sample.txt' , (err , data)=>{
    res.end(data)
  })

  fs.createReadStream('./sample.txt' , 'utf-8').pipe(zlib.createGunzip().pipe(fs.createWriteStream('./sample.zip')))

})

app.listen(8500 , ()=> console.log('server started at port 8500'))