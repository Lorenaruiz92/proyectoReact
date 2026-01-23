const API_URL = "http://localhost:5000/travels";

export const getTravels = async (continent) => {
  let url = API_URL;

  if (continent) {
    url += `?continent=${continent}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error("Error al obtener viajes");
  return res.json();
};

export const getTravelById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error al obtener viaje");
  return res.json();
};

export const createTravel = async (data) => {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
};

export const updateTravel = async (id, data) => {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
};

export const deleteTravel = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};


