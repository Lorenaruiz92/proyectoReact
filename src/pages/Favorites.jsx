import { useEffect, useState } from "react";
import { getFavorites , toggleFavorite } from "../services/favoriteService";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import "./Favorites.css";

const Favorites = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!user) return;

    getFavorites(user._id)
      .then(setFavorites)
      .catch(console.error);
  }, [user]);

  if (!user) return <p className="info"> Inicia sesión para ver favoritos </p>;

  const handleRemoveFavorite = async (travelId) => {
  await toggleFavorite(user._id, travelId);
  setFavorites(prev => prev.filter(t => t._id !== travelId));
};

  return (
    <div className="favorites-container">
      <h2>Mis destinos favoritos ❤️</h2>

      {favorites.length === 0 && <p>No tienes favoritos todavía</p>}

      <ul className="favorites-list">
        {favorites.map(travel => (
          <li key={travel._id} className="favorite-card">
            <img src={travel.image || "/default.webp"} alt={travel.name} />

            <div className="favorite-info">
              <h3>{travel.name}</h3>
              <p>{travel.price} €</p>
            </div>

            <div className="favorite-actions">
              <button onClick={() => addToCart(travel)}>🛒</button>
              <button onClick={() => handleRemoveFavorite(travel._id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Favorites;
