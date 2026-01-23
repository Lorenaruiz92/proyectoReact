import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { getTravels } from "../services/travelService";
import PacksTravel from "../components/PacksTravel";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import "./Travels.css";

const Travels = () => {
  const [travels, setTravels] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    getTravels().then(data => {
      setTravels(data);
    });

    const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavs);
  }, []);

  
  const toggleFavorite = (travel) => {
    let updated;
    if (favorites.some(fav => fav._id === travel._id)) {
      updated = favorites.filter(fav => fav._id !== travel._id);
    } else {
      updated = [...favorites, travel];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const isFavorite = (id) => favorites.some(fav => fav._id === id);

  
  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este viaje?")) return;

    try {
      await fetch(`http://localhost:3000/api/travels/${id}`, {
        method: "DELETE",
      });

      setTravels(travels.filter(travel => travel._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="travels-container">
      <h2>Destinos para una aventura salvaje 🧳🌍</h2>

      <ul>
        {travels.map(travel => (
          <li key={travel._id} className="travel-card">

            
            <Link to={`/travel/${travel._id}`}>
              <PacksTravel travel={travel} />
            </Link>

            
            <div className="travel-actions">
              <button onClick={() => addToCart(travel)}>🛒</button>
              <button onClick={() => toggleFavorite(travel)}>
                {isFavorite(travel._id) ? "❤️" : "🤍"}
              </button>
            </div>

            
            {user?.role === "admin" && (
              <div className="admin-actions">
                <Link to={`/edit-travel/${travel._id}`}>📋🖊️</Link>
                <button onClick={() => handleDelete(travel._id)}>🗑️</button>
              </div>
            )}

          </li>
        ))}
      </ul>

      <Outlet />
    </div>
  );
};

export default Travels;
