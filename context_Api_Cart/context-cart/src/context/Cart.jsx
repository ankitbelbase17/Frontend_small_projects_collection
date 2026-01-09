import {useContext ,createContext, useState} from "react"

export const CartContext = createContext(null);

export const useCart = () =>{
  const cart = useContext(CartContext);
  return cart;
}

const CartProvider = (props) => {
  const [Items , setItems] = useState([]);
 return <CartContext.Provider value= {{Items , setItems}}>
  {props.children}
 </CartContext.Provider>
}

export default CartProvider;