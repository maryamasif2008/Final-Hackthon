import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = product => {
    const exists = cart.find(item => item._id === product._id);
    if (exists) {
      setCart(cart.map(i => i._id === product._id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = id => setCart(cart.filter(i => i._id !== id));

  const updateQty = (id, qty) => {
    setCart(cart.map(i => i._id === id ? { ...i, qty: parseInt(qty) } : i));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty }}>
      {children}
    </CartContext.Provider>
  );
};
