-- database/schema.sql
CREATE DATABASE IF NOT EXISTS asignatura_ano;
USE asignatura_ano;

CREATE TABLE asignaturas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    año INT NOT NULL,
    profesor VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO asignaturas (nombre, año, profesor) VALUES
('Matemáticas', 2023, 'Juan Pérez'),
('Historia', 2023, 'María García'),
('Ciencias', 2024, 'Carlos López');