import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Places.css";

const Places = () => {
  const [places, setPlaces] = useState([]);
  const [country, setCountry] = useState("");
  const [placeId, setPlaceId] = useState("");
  const [selectedPlace, setSelectedPlace] = useState(null);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetch("http://localhost:5000/places")
      .then(res => res.json())
      .then(data => setPlaces(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const countryFromSearch = searchParams.get("country");
    if (countryFromSearch) {
      setCountry(countryFromSearch);
    }
  }, [searchParams]);

  const countries = [
    ...new Set(
      places
        .map(p => p.country?.trim())
        .filter(Boolean)
    )
  ].sort((a, b) => a.localeCompare(b));

  const filteredPlaces = country
    ? places.filter(
        p => p.country?.trim().toLowerCase() === country.trim().toLowerCase()
      )
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = filteredPlaces.find(p => p._id === placeId);
    setSelectedPlace(found || null);
  };

  return (
    <div className="places-container">
      <h2>Lugares increíbles para visitar 🌍</h2>

      <form className="places-form" onSubmit={handleSubmit}>
        <label>País:</label>
        <select
          value={country}
          onChange={e => {
            setCountry(e.target.value);
            setPlaceId("");
            setSelectedPlace(null);
          }}
        >
          <option value="">- País -</option>
          {countries.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label>Lugar:</label>
        <select
          value={placeId}
          onChange={e => setPlaceId(e.target.value)}
          disabled={!country}
        >
          <option value="">- Lugar -</option>
          {filteredPlaces.map(place => (
            <option key={place._id} value={place._id}>
              {place.name}
            </option>
          ))}
        </select>

        <button type="submit" disabled={!placeId}>
          Ver lugar
        </button>
      </form>

      {selectedPlace && (
        <div className="place-card">
          <h3>{selectedPlace.name}</h3>
          <img src={selectedPlace.image} alt={selectedPlace.name} />
          <p>{selectedPlace.description}</p>
        </div>
      )}
    </div>
  );
};

export default Places;
