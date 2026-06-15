# Actividad 8: Diseño de API con base de datos MySQL

API REST desarrollada con Express para gestionar los posts y autores de un blog.

## Requisitos

- Node.js 18 o superior
- MySQL 8

## Instalación

1. Ejecutar `database/blog_db.sql` en MySQL Workbench.
2. Copiar `.env.example` como `.env` y completar las credenciales de MySQL.
3. Instalar dependencias y arrancar el servidor:

```bash
npm install
npm run dev
```

La API estará disponible en `http://localhost:3000/api`.

## Endpoints

| Método | URL | Descripción |
|---|---|---|
| GET | `/api` | Comprueba el funcionamiento de la API |
| GET | `/api/posts` | Recupera todos los posts con los datos completos del autor |
| GET | `/api/posts/:id` | Recupera un post con los datos completos del autor |
| POST | `/api/posts` | Crea un nuevo post |
| GET | `/api/authors` | Recupera todos los autores |
| GET | `/api/authors/:id` | Recupera un autor |
| POST | `/api/authors` | Crea un nuevo autor |
| GET | `/api/authors/:id/posts` | Recupera un autor y todos sus posts |

## Ejemplos de creación

### Crear un autor

```http
POST /api/authors
Content-Type: application/json

{
  "name": "Laura Martin",
  "email": "laura@example.com",
  "image": "https://example.com/laura.jpg"
}
```

### Crear un post

```http
POST /api/posts
Content-Type: application/json

{
  "title": "API REST con Express",
  "description": "Guia para crear una API.",
  "category": "Desarrollo web",
  "author_id": 1
}
```

## Relación con la rúbrica

- Las tablas `authors` y `posts` contienen todos los campos solicitados.
- El proyecto usa Express y todas sus rutas parten del prefijo `/api`.
- Existen endpoints para recuperar y crear posts y autores.
- Las consultas de posts usan `INNER JOIN` para incluir todos los datos del autor.
- `/api/authors/:id/posts` recupera los posts de un autor concreto.
- `node_modules` está excluido mediante `.gitignore`.
- La estructura de la base de datos se entrega en `database/blog_db.sql`.
