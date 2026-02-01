import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTravelById } from "../services/travelService";
import "./Travel.css";

const Travel = () => {
  const { id } = useParams();
  const [travel, setTravel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTravelById(id)
      .then(data => setTravel(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Cargando viaje...</p>;
  if (!travel) return <p>Viaje no encontrado</p>;

  return (
    <div className="travel-detail">
      <h2>{travel.name}</h2>

      <p>
        {travel.country} – {travel.continent}
      </p>

      <p>{travel.days} días</p>
      <p>Precio: {travel.price} €</p>

      <img
        src={travel.image}
        alt={travel.name}
        className="travel-image"
      />

      <p className="travel-description">
        {travel.description}
      </p>
    </div>
  );
};

export default Travel;



