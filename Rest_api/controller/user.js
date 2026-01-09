const User = require("../model/user")

async function handleGetAllUsers(req , res){
  const allDbUsers = await(User.find({}));
  return res.json(allDbUsers);
}

async function handlegetUsersById(req , res){
  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({errir: "User Not Found"});
   return res.json(user);
}

async function handleCreateUser(req , res){
  const body = req.body;
  if(
    !body||!body.firstName||!body.lastName||!body.email||!body.jobTitle||
    !body.gender){
      return res.status(400).json({msg:"All fields are required"});
    }

    const result =await User.create({
      firsName:body.firstName,
      lastName:body.lastName,     
      email:body.email,
      gender:body.gender,
      jobTitle:body.jobTitle,
    })
    console.log("Result", result);

    res.status(201).json({msg:"Successful"})
}


 

module.exports ={
  handleGetAllUsers,
  handlegetUsersById,
  handleCreateUser,
}