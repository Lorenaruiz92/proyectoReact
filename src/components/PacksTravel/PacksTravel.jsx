import { useAuth } from "../../hooks/useAuth";
import { toggleFavorite } from "../../services/favoriteService";
import { useCart } from "../../hooks/useCart";
import { useNavigate } from "react-router-dom";
import "./PacksTravel.css"

const PacksTravel = ({ travel }) => {
  const { user, updateUser } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const isFavorite = user?.favorites?.includes(travel._id);

  const handleFavorite = async (e) => {
    e.stopPropagation();
    const updatedUser = await toggleFavorite(user._id, travel._id);
    updateUser(updatedUser);
  }
  const goToPlace = () => {
  if (!travel.country) return;
  navigate(`/places?country=${travel.country.trim()}`);
};

  return (
    <div className="pack-card">
      <div className="pack-image">
        <img src={travel.image || "/default.webp"} alt={travel.name} />
      </div>

      <div className="pack-content">
        <h3 onClick={goToPlace}>{travel.name}</h3>
        <p>{travel.days} días</p>
        <p>Precio: {travel.price} €</p>

        <div className="pack-actions">
          <button onClick={() => addToCart(travel)}>🛒</button>
          {user && (
          <button className={isFavorite ? "favorite-active" : "favorite"} onClick={handleFavorite}>
            ♥️
          </button>
        )}
        </div>
      </div>
    </div>
  );
};

export default PacksTravel;

