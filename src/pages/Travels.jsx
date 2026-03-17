import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTravels, deleteTravel } from "../services/travelService";
import PacksTravel from "../components/PacksTravel/PacksTravel.jsx";
import { useAuth } from "../hooks/useAuth";
import "./Travels.css";

const Travels = () => {
 const [travels, setTravels] = useState([]);
 const { user } = useAuth();

  useEffect(() => {
    getTravels().then(setTravels);
  },
  []);
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("¿Eliminar este viaje?");
    if (!confirmDelete) return;

    await deleteTravel(id);
    setTravels(travels.filter(travel => travel._id !== id));
  };

  return (
    <div className="travels-container">
      <h2>Destinos para una aventura salvaje 🧳🌍</h2>
        {user?.role === "admin" && (
        <div className="admin-actions-global">
          <Link to="/create-travel" className="admin-btn">➕ Crear viaje</Link>
        </div>
      )}
      <ul>
        {travels.map(travel => (
          <li key={travel._id} className="travel-card">
            <PacksTravel travel={travel} />
            {user?.role === "admin" && (
              <div className="admin-actions">
                <Link to={`/edit-travel/${travel._id}`}>✏️</Link>
                <button onClick={() => handleDelete(travel._id)}>🗑</button>
              </div>
            )}

          </li>
        ))}
      </ul>
    </div>
  );
};

export default Travels;

