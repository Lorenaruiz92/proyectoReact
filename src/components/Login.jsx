import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { loginRequest } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await loginRequest({ email, password });
      login(user);
      navigate("/travels");
    } catch (error) {
      alert("Email o contraseña incorrectos");
    }
  };

  return (
    <div className="login-container">
     <h2>Login</h2>
     
     <form onSubmit={handleSubmit}>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button type="submit">Entrar</button>
    </form>
    </div>
  );
};

export default Login;

