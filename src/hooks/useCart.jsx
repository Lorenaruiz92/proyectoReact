import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

export const useCart = () => {
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (travel) => {
    setCart(prev => {
      if (prev.find(item => item._id === travel._id)) return prev;
      return [...prev, travel];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item._id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkout = () => {
    alert("🧳 Viaje reservado con éxito");
    clearCart();
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    checkout
  };
};
