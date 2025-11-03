CREATE DATABASE pokemon;
USE pokemon;

CREATE TABLE tipo (
    id_tipo INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(20) NOT NULL
);

CREATE TABLE pokemon (
    id_poke INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(30) NOT NULL,
    nivel INT NOT NULL,
    id_tipo INT,
    FOREIGN KEY (id_tipo) REFERENCES tipo(id_tipo)
);

CREATE TABLE entrenador (
    id_ent INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(30) NOT NULL,
    ciudad VARCHAR(30)
);

CREATE TABLE equipo (
    id_equipo INT PRIMARY KEY AUTO_INCREMENT,
    id_ent INT,
    id_poke INT,
    fecha DATE,
    FOREIGN KEY (id_ent) REFERENCES entrenador(id_ent),
    FOREIGN KEY (id_poke) REFERENCES pokemon(id_poke)
);