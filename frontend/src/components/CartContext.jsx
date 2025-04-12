import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (course) => {
    setCartItems((prev) => {
      if (prev.find((item) => item.id === course.id)) return prev;
      return [...prev, course];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  
  const cartItemCount = cartItems.length;

  return (
    <CartContext.Provider
      value={{ cartItems, cartItemCount, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
