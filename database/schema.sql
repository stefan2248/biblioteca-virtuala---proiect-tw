-- Biblioteca Virtuala, Etapa 11. Se executa automat pe un volum nou.
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS biblioteca_virtuala
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE biblioteca_virtuala;

DROP TABLE IF EXISTS carti;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE carti (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  title VARCHAR(100) NOT NULL,
  `read` BOOLEAN NOT NULL DEFAULT FALSE,
  format ENUM('fizica', 'digital', 'audiobook') NOT NULL DEFAULT 'fizica',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_carti_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_carti_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_carti_user (user_id)
);

INSERT INTO categorii (nume) VALUES ('fictiune'), ('stiinta'), ('biografie');

-- Conturi demo: parola123, salvata ca hash bcrypt cu cost 10.
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@biblioteca.local', '$2b$10$wRZnamcUuA2DaxaqhAx5vuymv2HI4hh69l3Cn6S3CCb1QbrDukYZi'),
  (2, 'Bogdan Demo', 'bogdan@biblioteca.local', '$2b$10$wRZnamcUuA2DaxaqhAx5vuymv2HI4hh69l3Cn6S3CCb1QbrDukYZi');

INSERT INTO carti (user_id, categorie_id, title, `read`, format) VALUES
  (1, 1, 'Ion', FALSE, 'fizica'),
  (1, 1, 'Moara cu Noroc', TRUE, 'digital'),
  (1, 1, 'Enigma Otiliei', FALSE, 'audiobook'),
  (2, 2, 'O scurta istorie a timpului', FALSE, 'fizica'),
  (2, 3, 'Steve Jobs', FALSE, 'digital');
