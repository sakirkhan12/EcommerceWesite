import { createContext, useEffect, useState } from "react";
import API from "../services/api";

export const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  // GET CART
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart", {
        withCredentials: true,
      });

      setCart(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ADD TO CART
  const addToCart = async (productId) => {
    try {
      await API.post(
        "/cart/add",
        { productId },
        { withCredentials: true }
      );

      await fetchCart(); // 🔥 refresh state
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ REMOVE FROM CART (IMPORTANT)
  const removeFromCart = async (id) => {
    try {
      await API.delete(`/cart/${id}`, {
        withCredentials: true,
      });

      await fetchCart(); // 🔥 THIS FIXES NAVBAR ISSUE
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        fetchCart,
        addToCart,
        removeFromCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}