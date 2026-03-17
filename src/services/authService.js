const API_URL = "http://localhost:5000";

export const loginRequest = async (data) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Login incorrecto");
  }

  const result = await res.json();

  localStorage.setItem("token", result.token);

  return result;
};
