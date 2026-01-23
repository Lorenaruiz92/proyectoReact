import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./CreateTravel.css";

const CreateTravel = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    continent: "",
    price: "",
    description: "",
  });

  if (!user || user.role !== "admin") {
    return <p>No tienes permisos para crear viajes</p>;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/travels", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Error al crear viaje");
      }

      alert("Viaje creado correctamente");
      navigate("/travels");
    } catch (error) {
      console.error(error);
      alert("Error al crear viaje");
    }
  };

  return (
    <div className="create-travel">
      <h2>Crear nuevo viaje</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Nombre del viaje"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="continent"
          placeholder="Continente"
          value={formData.continent}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Precio"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Descripción"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Crear viaje</button>
      </form>
    </div>
  );
};

export default CreateTravel;
