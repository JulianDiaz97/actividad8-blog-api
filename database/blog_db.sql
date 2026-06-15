DROP DATABASE IF EXISTS blog_db;
CREATE DATABASE blog_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE blog_db;

CREATE TABLE authors (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  image VARCHAR(500) NULL
);

CREATE TABLE posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  creation_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  category VARCHAR(100) NOT NULL,
  author_id INT UNSIGNED NOT NULL,
  CONSTRAINT fk_posts_authors
    FOREIGN KEY (author_id) REFERENCES authors(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

CREATE INDEX idx_posts_author_id ON posts(author_id);

INSERT INTO authors (name, email, image) VALUES
  ('Ana Garcia', 'ana@example.com', 'https://example.com/ana.jpg'),
  ('Carlos Lopez', 'carlos@example.com', 'https://example.com/carlos.jpg');

INSERT INTO posts (title, description, category, author_id) VALUES
  ('Introduccion a Express', 'Conceptos basicos para crear una API REST.', 'Desarrollo web', 1),
  ('Primeros pasos con MySQL', 'Creacion de tablas y consultas SQL.', 'Bases de datos', 1),
  ('JavaScript moderno', 'Novedades principales de JavaScript.', 'Programacion', 2);
