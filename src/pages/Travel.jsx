import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTravelById } from "../services/travelService";

const Travel = () => {
  const { id } = useParams();
  const [travel, setTravel] = useState(null);

 useEffect(() => {
    getTravelById(id).then(setTravel);
  }, [id]);

  if (!travel) return <p>Cargando viaje...</p>;

  return (
    <div className="travel-container">
      <h2>{travel.name}</h2>
     <p>{travel.days} días</p>
     <p>Precio: {travel.price}</p>
    </div>
  );
};

export default Travel;

