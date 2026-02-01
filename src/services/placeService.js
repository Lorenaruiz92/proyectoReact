const API_URL = "http://localhost:5000/places";

export const getPlacesByCountry = async (country) => {
  const res = await fetch(`${API_URL}?country=${country}`);
  if (!res.ok) throw new Error("Error al obtener lugares");
  return res.json();
};
