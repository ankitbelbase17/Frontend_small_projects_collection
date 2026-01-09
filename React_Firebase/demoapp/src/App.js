import './App.css';
import {useFirebase} from "./context/Firebase";
import {useState} from "react";



function App() {
  const firebase = useFirebase();
  const [email , setemail] = useState("");
  const [password , setpassword] = useState("");
 
  return (
    <div className="App">
     <h1>Firebase Demo App</h1>
     <input onChange={e => setemail(e.target.value)} value={email}  type="email" placeholder='Enter Email' />
     <input onChange={e => setpassword(e.target.value)} value={password} type="password"  placeholder='Enter Password'/>
     <button onClick ={(e) =>{firebase.signupUserWithEmailAndPassword(email , password)}}>SingUp</button>
    
     
    </div>
  );
}

export default App;
