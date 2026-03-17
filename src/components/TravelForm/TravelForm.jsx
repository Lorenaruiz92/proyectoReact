import { useEffect, useState } from "react";
import { createTravel, updateTravel, getTravelById } from "../../services/travelService";
import { useNavigate, useParams } from "react-router-dom";
import "./TravelForm.css"

const TravelForm = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    continent: "",
    price: ""
  });

  useEffect(() => {
    if (id) {
      getTravelById(id).then(setFormData);
    }
  }, [id]);

  const handleChange = (e)=> {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      await updateTravel(id, formData);
    } else {
      await createTravel(formData);
    }

    navigate("/travels");
  };

  return (
    <form className="travel-form" onSubmit={handleSubmit}>
    <h2>{id ? "Editar viaje" : "Crear viaje"}</h2>
      <input name="name" placeholder="Nombre" value={formData.name} onChange={handleChange} />
      <input name="continent" placeholder="Continente" value={formData.continent} onChange={handleChange} />
      <input name="price" placeholder="Precio" value={formData.price} onChange={handleChange} />

      <button type="submit">
        {id ? "Actualizar viaje" : "Crear viaje"}
      </button>
    </form>
  );
};

export default TravelForm;
