const API_URL = "http://localhost:5000/favorites";

export const toggleFavorite = async (userId, travelId) => {
  const res = await fetch(`${API_URL}/${userId}/${travelId}`, {
    method: "POST"
  });

  if (!res.ok) {
    throw new Error("Error al marcar favorito");
  }

  return await res.json();
};

export const getFavorites = async (userId) => {
  const res = await fetch(`${API_URL}/${userId}`);

  if (!res.ok) {
    throw new Error("Error al obtener favoritos");
  }

  return await res.json();
};




