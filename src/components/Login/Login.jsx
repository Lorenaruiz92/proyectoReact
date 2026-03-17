import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { loginRequest } from "../../services/authService";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, login, logout } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginRequest({ email, password });
      console.log("RESPUESTA LOGIN:", response);

     login(
      {
        _id: response._id,
        name: response.name,
        email: response.email,
        role: response.role,
        favorites: response.favorites || []
      },
    ); 
     
      setEmail("");
      setPassword("");

    } catch (error) {
      console.log("ERROR LOGIN", error);
      alert("Email o contraseña incorrectos");
    }
  };

  if (user) {
    return (
      <div className="login-container logged">
        <p>
          👋 Hola <strong>{user.name}</strong>
        </p>
        {user.role === "admin" && (
        <p className={`role ${user.role}`}>
          Rol: {user.role.toUpperCase()}
        </p>
        )}
        <button onClick={logout}>Cerrar sesión</button>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h2>Iniciar cuenta</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};

export default Login;
