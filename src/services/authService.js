const API_URL = "http://localhost:5000/auth/login";

export const loginRequest = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Login incorrecto");
  }

  return await res.json();
};

