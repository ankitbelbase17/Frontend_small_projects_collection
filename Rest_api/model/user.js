const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  firsName:{
    type:String,
    required:true,
  },
  lastName:{
    type:String,
  },
  email:{
    type:String,
    required:true,
    unique:true,
  },
  jobTitle:{
    type:String,

  },
  gender:{
    type:String,
  },

} , {timeStamps : true})

const User = mongoose.model('user' , userSchema)

module.exports = User;