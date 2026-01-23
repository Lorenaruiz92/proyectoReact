import React from "react";
import {useCart} from "../hooks/useCart.jsx";
import { useAuth } from "../hooks/useAuth.jsx";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleReserve = () => {
    alert("🧳 Viaje reservado con éxito");
  };

  if (!isAuthenticated) {
  return <p>Debes iniciar sesión para reservar</p>;
}

  if (cart.length === 0) {
    return <p>El carrito está vacío</p>;
  }

  return (
    <div className="cart-info">
      <h2>Mis viajes</h2>

      {cart.map(travel => (
        <div key={travel._id}>
          <p>{travel.name}</p>
          <button onClick={() => removeFromCart(travel._id)}>
            Eliminar
          </button>
        </div>
      ))}
       <br/>
      <button onClick={handleReserve}>
        Reservar viajes
      </button>
       <br/>
      <Link to="/travels">Volver a viajes</Link>
    </div>
  );
};

export default Cart;