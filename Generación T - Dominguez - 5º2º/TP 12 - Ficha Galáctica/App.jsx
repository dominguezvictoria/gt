import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [characterData, setCharacterData] = useState(null);
  const [nickname, setNickname] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingCharacter, setLoadingCharacter] = useState(false);

  useEffect(() => {
    fetch("https://swapi.dev/api/people/?page=1")
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results);
        setLoadingList(false);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (!selectedUrl) return;
    setLoadingCharacter(true);
    fetch(selectedUrl)
      .then((res) => res.json())
      .then((data) => {
        setCharacterData(data);
        setLoadingCharacter(false);
      })
      .catch((err) => console.error(err));
  }, [selectedUrl]);

  const handleSave = () => {
    setSaved(true);
  };

  return (
    <div className="app-container">
      <h1>Ficha Galáctica</h1>

      <div className="form-section">
        <label>Seleccioná un personaje:</label>
        {loadingList ? (
          <p>Cargando personajes...</p>
        ) : (
          <select
            value={selectedUrl}
            onChange={(e) => setSelectedUrl(e.target.value)}
          >
            <option value="">-- Elegí --</option>
            {characters.map((char) => (
              <option key={char.url} value={char.url}>
                {char.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {loadingCharacter && <p>Cargando detalles del personaje...</p>}

      {characterData && (
        <div className="preview-section">
          <h2>Vista previa:</h2>
          <p><strong>Nombre:</strong> {characterData.name}</p>
          <p><strong>Altura:</strong> {characterData.height} cm</p>
          <p><strong>Año de nacimiento:</strong> {characterData.birth_year}</p>
        </div>
      )}

      {selectedUrl && characterData && (
        <div className="form-section">
          <h2>Tu ficha:</h2>
          <label>
            Apodo en tu ficha:
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
            />
            ¿Es tu favorito?
          </label>
          <button onClick={handleSave}>Guardar ficha</button>
        </div>
      )}

      {saved && characterData && (
        <div className="summary-section">
          <h2>Resumen de tu ficha:</h2>
          <p><strong>Nombre:</strong> {characterData.name}</p>
          <p><strong>Altura:</strong> {characterData.height} cm</p>
          <p><strong>Año de nacimiento:</strong> {characterData.birth_year}</p>
          <p><strong>Apodo:</strong> {nickname || "(sin apodo)"}</p>
          <p>
            <strong>Favorito:</strong> {isFavorite ? "Sí" : "No"}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;