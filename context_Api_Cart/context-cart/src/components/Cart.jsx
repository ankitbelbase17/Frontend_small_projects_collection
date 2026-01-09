import React from "react";
import { useCart } from "../context/Cart";

const Cart = () => {
  const cart = useCart();
  const total = cart.Items.reduce((a, b) => a + b.price, 0);
  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart &&
        cart.Items.map((item) => (
          <div className="final-cart-details">
            <div>{item.name}</div>
            <p>{item.price}</p>
          </div>
        ))}
      <h5>Total Bill: RS{total}</h5>
    </div>
  );
};

export default Cart;
