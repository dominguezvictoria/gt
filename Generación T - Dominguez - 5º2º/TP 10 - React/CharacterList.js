import React, { useState, useEffect } from 'react';
import { Card, Grid, Image } from 'semantic-ui-react';

function CharacterList({ onSelect }) {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => setCharacters(data.results))
      .catch(err => console.error(err));
  }, []);

  return (
    <Grid columns={4} stackable>
      {characters.map(char => (
        <Grid.Column key={char.id}>
          <Card onClick={() => onSelect(char)}>
            <Image src={char.image} wrapped ui={false} />
            <Card.Content>
              <Card.Header>{char.name}</Card.Header>
              <Card.Meta>{char.species}</Card.Meta>
            </Card.Content>
          </Card>
        </Grid.Column>
      ))}
    </Grid>
  );
}

export default CharacterList;