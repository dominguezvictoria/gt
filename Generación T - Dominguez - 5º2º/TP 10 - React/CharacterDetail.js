import React from 'react';
import { Segment, Image, List, Button } from 'semantic-ui-react';

function CharacterDetail({ character, onBack }) {
  return (
    <Segment>
      <Button onClick={onBack} color="blue">Volver</Button>
      <h2>{character.name}</h2>
      <Image src={character.image} size="medium" rounded />
      <List>
        <List.Item><strong>Estado:</strong> {character.status}</List.Item>
        <List.Item><strong>Especie:</strong> {character.species}</List.Item>
        <List.Item><strong>Género:</strong> {character.gender}</List.Item>
        <List.Item><strong>Origen:</strong> {character.origin.name}</List.Item>
        <List.Item><strong>Ubicación:</strong> {character.location.name}</List.Item>
      </List>
    </Segment>
  );
}

export default CharacterDetail;