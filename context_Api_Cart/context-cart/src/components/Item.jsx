import React  from "react";
import { useCart } from "../context/Cart";

const Item = (props) =>{
  const cart = useCart();
  return(
    
      <div className="items-wrapper">
        <h4>{props.name}</h4>
        <p>{props.price}</p>
        <button onClick={()=>{cart.setItems([...cart.Items ,{name:props.name , price: props.price} ])}}>Add to card</button>
      </div>

    
 
  );
}

export default Item;