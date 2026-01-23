import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./EditTravel.css";

const EditTravel = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    continent: "",
    price: "",
    description: "",
  });

  
  if (!user || user.role !== "admin") {
    return <p>No tienes permisos para editar viajes</p>;
  }

  useEffect(() => {
    fetch(`http://localhost:3000/api/travels/${id}`)
      .then(res => res.json())
      .then(data => setFormData(data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:3000/api/travels/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Error al actualizar");

      alert("Viaje actualizado");
      navigate("/travels");
    } catch (error) {
      console.error(error);
      alert("Error al actualizar");
    }
  };

  return (
    <div className="edit-travel">
      <h2>Editar viaje</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="continent"
          value={formData.continent}
          onChange={handleChange}
        />

        <input
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <button type="submit">Guardar cambios</button>
      </form>
    </div>
  );
};

export default EditTravel;
