import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const fetchCart = async () => {
    setLoaded(false);
    try {
      const res = await axios.get(
        "http://localhost:5002/courses/cart",
        getAuthHeader()
      );
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoaded(true);
    }
  };

  const addToCart = async (course) => {
    try {
      await axios.post(
        `http://localhost:5002/courses/cart/add/${course._id}`,
        {},
        getAuthHeader()
      );
      await fetchCart();
    } catch (err) {
      console.error("Error adding to cart:", err.response?.data || err.message);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5002/courses/cart/remove/${id}`,
        getAuthHeader()
      );
      await fetchCart();
    } catch (err) {
      console.error("Error removing from cart:", err);
    }
  };

  const cartItemCount = cartItems.length;

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      cartItemCount,
      loaded,
      fetchCart
    }}>
      {children}
    </CartContext.Provider>
  );
};
