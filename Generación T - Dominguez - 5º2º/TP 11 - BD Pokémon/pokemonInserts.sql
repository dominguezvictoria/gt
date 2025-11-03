INSERT INTO tipo (nombre) VALUES 
('Fuego'),
('Agua'),
('Electrico'),
('Planta');

INSERT INTO pokemon (nombre, nivel, id_tipo) VALUES
('Pikachu', 15, 3),
('Charmander', 12, 1),
('Bulbasaur', 10, 4),
('Squirtle', 14, 2),
('Vulpix', 13, 1);

INSERT INTO entrenador (nombre, ciudad) VALUES
('Ash', 'Pueblo Paleta'),
('Misty', 'Ciudad Celeste'),
('Brock', 'Ciudad Plateada');

INSERT INTO equipo (id_ent, id_poke, fecha) VALUES
(1, 1, '2025-10-31'),
(1, 2, '2025-10-31'),
(2, 4, '2025-10-30'),
(3, 3, '2025-10-29');