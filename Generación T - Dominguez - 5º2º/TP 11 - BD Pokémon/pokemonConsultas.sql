1. SELECT p.nombre AS Pokemon, p.nivel, t.nombre AS Tipo
FROM pokemon p
INNER JOIN tipo t ON p.id_tipo = t.id_tipo;

2. SELECT e.nombre AS Entrenador, p.nombre AS Pokemon
FROM equipo eq
INNER JOIN entrenador e ON eq.id_ent = e.id_ent
INNER JOIN pokemon p ON eq.id_poke = p.id_poke;

3. SELECT nombre, nivel
FROM pokemon
WHERE id_tipo = 1;

4. SELECT p.nombre, p.nivel
FROM pokemon p
INNER JOIN equipo eq ON p.id_poke = eq.id_poke
INNER JOIN entrenador e ON eq.id_ent = e.id_ent
WHERE e.nombre = 'Ash';