import {getAuth ,createUserWithEmailAndPassword} from "firebase/auth"
import {app} from "../Firebase"
import {useState} from "react";

const auth = getAuth(app);

const Signup = () => {
  const[email , setemail] = useState("");
  const[password , setpassword] = useState("");
  const createUser =() =>{
    createUserWithEmailAndPassword(auth, email, password).then(
      value => alert("success"))
  }
  


  return (
    <div>
      <label htmlFor="email">Email:    </label>
      <input onChange={e => setemail(e.target.value)} id="email" type="text" placeholder="Enter email" required/>
      <br />
      <label htmlFor="password">Password: </label>
      <input onChange={e => setpassword(e.target.value)} id="password" type="text" placeholder="Enter password" required/>
      <br />
      <button onClick ={createUser} >Submit</button>
    </div>
  )
}

export default Signup