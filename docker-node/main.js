const express = require('express')
const app = express()

const PORT = process.env.PORT || 8000

app.get('/' , (req ,res)=>{
  res.json({message:'Hey , I am inside docker container'})
})

app.listen(PORT , ()=>console.log(`server started at port ${PORT}`))