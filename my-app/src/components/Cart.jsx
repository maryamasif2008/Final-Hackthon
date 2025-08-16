import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useContext(CartContext);

  return (
    <section id="cart">
      <h2>Your Cart</h2>
      <div id="cart-items">
        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          cart.map(item => (
            <div className="cart-item" key={item._id}>
              <h4>{item.name}</h4>
              <input
                type="number"
                value={item.qty}
                min="1"
                onChange={e => updateQty(item._id, e.target.value)}
              />
              <p>Total: ${item.qty * item.price}</p>
              <button onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Cart;
