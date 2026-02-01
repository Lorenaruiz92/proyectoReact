import { useState } from "react";
import "./Register.css"

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    continent: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (!res.ok) {
      alert("Error al registrarse");
      return;
    }

    alert("🎉 Usuario registrado correctamente");
    setForm({ name:"", email:"", password:"", phone:"", continent:"" });
  };

  return (
    <div className="register-container">
     <form className="register-form" onSubmit={handleSubmit}>
      <h3>Registrate</h3>

      <input name="name" placeholder="Nombre completo" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required />
      <input name="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} required />

      <select name="continent" value={form.continent} onChange={handleChange} required>
        <option value="">- Continente -</option>
        <option value="Europa">Europa</option>
        <option value="Asia">Asia</option>
        <option value="África">África</option>
        <option value="América">América</option>
        <option value="Oceanía">Oceanía</option>
      </select>

      <button type="submit">Registrarse</button>
    </form>
  </div>
  );
};

export default Register;
