import React, { useState } from 'react';
import CharacterList from './CharacterList';
import CharacterDetail from './CharacterDetail';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const handleBack = () => setSelectedCharacter(null);

  return (
    <div className="app-container">
      <h1>Rick and Morty Characters</h1>
      {selectedCharacter ? (
        <CharacterDetail character={selectedCharacter} onBack={handleBack} />
      ) : (
        <CharacterList onSelect={setSelectedCharacter} />
      )}
    </div>
  );
}

export default app;