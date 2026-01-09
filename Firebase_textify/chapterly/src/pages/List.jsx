import React , {useState} from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useFirebase} from "../context/Firebase"

const ListingPage = () => {

  const [name , setName] = useState("");
  const [isbnNumber , setisbnNumber] = useState("");
  const [price , setPrice] = useState("");
  const [coverpic , setCoverpic] = useState("");
  const firebase = useFirebase();

  const handleSubmit = async (e) =>{
    e.preventDefault();
    await firebase.handleCreateNewListing(name , isbnNumber , price , coverpic);
  };


  return (
    <div className="container mt-5 d-flex  flex-column justify-content-center align-items-center " style={{height:"100vh" }}>
    <h2>BOOK-LISTING</h2>
     <Form  onSubmit={handleSubmit} style={{width:"100%" }}>
    <Form.Group className="mb-3" controlId="formBasicEmail">
      <Form.Label>Enter Book Name </Form.Label>
      <Form.Control onChange ={(e) =>setName(e.target.value)} value={name} type="text" placeholder="Alchemist" />
     
    </Form.Group>

    <Form.Group className="mb-3" controlId="formBasicPassword">
      <Form.Label>ISBN</Form.Label>
      <Form.Control onChange={(e) =>setisbnNumber(e.target.value)} value={isbnNumber} type="text" placeholder="978-92-12476-06-5" />
    </Form.Group>

    <Form.Group className="mb-3" controlId="formBasicPassword">
      <Form.Label>Price</Form.Label>
      <Form.Control onChange={(e) =>setPrice(e.target.value)} value={price} type="text" placeholder="RS-2000" />
    </Form.Group>

    <Form.Group className="mb-3" controlId="formBasicPassword">
      <Form.Label>Coverpic</Form.Label>
      <Form.Control onChange={(e) =>setCoverpic(e.target.files[0])} type="file" />
    </Form.Group>

    
    
    <Button  variant="primary" type="submit">
      Create
    </Button>

  </Form>
  
  </div>  )
}

export default ListingPage;