import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart, checkout } = useCart();
  const { user } = useAuth();

  if (!user) {
    return <p className="cart-message">Debes iniciar sesión para reservar</p>;
  }

  if (cart.length === 0) {
    return <p className="cart-message">El carrito está vacío</p>;
  }

  return (
    <div className="cart-info">
      <h2>Mis viajes</h2>

      {cart.map(travel => (
        <div key={travel._id}>
          <p>{travel.name}</p>
          <button
            className="delete-btn"
            onClick={() => removeFromCart(travel._id)}
          >
            ❌
          </button>
        </div>
      ))}

      <br />
      <button className="booking-btn" onClick={checkout}>
        Reservar viajes
      </button>
      <br />
      <Link to="/travels">Volver a viajes</Link>
    </div>
  );
};

export default Cart;
