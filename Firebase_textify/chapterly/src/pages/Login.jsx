import React ,{useState , useEffect} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useFirebase} from "../context/Firebase"
import {useNavigate} from "react-router-dom";

export const LoginPage = () => {
  const [email , setemail] = useState("");
  const [password , setpassword] = useState("");
  const Firebase = useFirebase();
  const navigate = useNavigate();

  const handleSubmit = async (e) =>{
    e.preventDefault();
    await  Firebase.signinUserWithEmailAndPass(email ,password)
   }

   useEffect(() =>{
    if(Firebase.isLoggedIn){
      
      navigate("/");

     
    }
   } , [Firebase , navigate])
  return (
    <div className="container mt-5 d-flex  flex-column justify-content-center align-items-center " style={{height:"100vh" }}>
      <h1 className="text-decoration-underline">LOG IN</h1>
       <Form  onSubmit={handleSubmit} style={{width:"100%" }}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control onChange ={(e) =>setemail(e.target.value)} value={email} type="email" placeholder="Enter email" />
       
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control onChange={(e) =>setpassword(e.target.value)} value={password} type="password" placeholder="Password" />
      </Form.Group>
      
      <Button  variant="primary" type="submit">
        Login
      </Button>

    </Form>
    <Button style={{transform:"translate(-50% , -100%)"}} onClick ={e => Firebase.singinWithGoogle()} className="mx-3" variant="danger" >
        Signin with Google
      </Button>
    </div>
  )
}

