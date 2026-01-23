const API_URL = "http://localhost:5000/auth";

export const loginRequest = async (data) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Login incorrecto");
  }

  return res.json();
};







// export const loginUser = async (data) => {
//   const res = await fetch("http://localhost:5000/auth/login", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(data)
//   });

//   if (!res.ok) {
//     throw new Error("Error en login");
//   }

//   return res.json();
// };
