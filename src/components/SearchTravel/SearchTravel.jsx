import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTravels } from "../../services/travelService";
import "./SearchTravel.css";

const SearchTravel = () => {
const navigate = useNavigate();

  const [continent, setContinent] = useState("");
  const [travelId, setTravelId] = useState("");
  const [travels, setTravels] = useState([]);

useEffect(() => {
  if (!continent) {
      setTravels([]);
      return;
    }
  getTravels().then(data => {
    const filtered = data.filter(
      travel => travel.continent === continent
    );
    const sorted = filtered.sort((a, b) => a.name.localeCompare(b.name));
    setTravels(sorted);
  });
}, [continent]);
      
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!travelId) return;
    
   const selectedTravel = travels.find(t => t._id === travelId);
    if (!selectedTravel) return;

    navigate (
      `/travel/${travelId}`
    );
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit}>
        <fieldset>
          <label>Selecciona el continente:</label>
          <select
            value={continent}
            onChange={(e) => {
              setContinent(e.target.value);
              setTravelId("");
            }}
          >
            <option value="">- Continentes -</option>
            <option value="África">África</option>
            <option value="América">América</option>
            <option value="Asia">Asia</option>
            <option value="Europa">Europa</option>
            <option value="Oceanía">Oceanía</option>
          </select>

          <br />

          <label>Selecciona el viaje:</label>
          <select
            value={travelId}
            onChange={e => setTravelId(e.target.value)}
            disabled={!continent}
          >
            <option value="">- Viaje -</option>
            {travels.map(travel => (
              <option key={travel._id} value={travel._id}>
                {travel.name} ({travel.country})
              </option>
            ))}
          </select>

          <br />
          <button type="submit">Enviar</button>

        </fieldset>
      </form>
    </div>
  );
};

export default SearchTravel;



