const db = require("../config/database");

const postSelect = `
  SELECT
    p.id, p.title, p.description, p.creation_date, p.category,
    a.id AS author_id, a.name AS author_name,
    a.email AS author_email, a.image AS author_image
  FROM posts p
  INNER JOIN authors a ON a.id = p.author_id
`;

function formatPost(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    creation_date: row.creation_date,
    category: row.category,
    author: {
      id: row.author_id,
      name: row.author_name,
      email: row.author_email,
      image: row.author_image,
    },
  };
}

async function getPosts(req, res, next) {
  try {
    const [posts] = await db.query(`${postSelect} ORDER BY p.creation_date DESC`);
    res.json(posts.map(formatPost));
  } catch (error) {
    next(error);
  }
}

async function getPostById(req, res, next) {
  try {
    const [posts] = await db.execute(`${postSelect} WHERE p.id = ?`, [req.params.id]);

    if (!posts.length) {
      return res.status(404).json({ error: "Post no encontrado" });
    }

    res.json(formatPost(posts[0]));
  } catch (error) {
    next(error);
  }
}

async function createPost(req, res, next) {
  const { title, description, category, author_id } = req.body;

  if (!title?.trim() || !description?.trim() || !category?.trim() || !author_id) {
    return res.status(400).json({
      error: "Los campos title, description, category y author_id son obligatorios",
    });
  }

  try {
    const [authors] = await db.execute("SELECT id FROM authors WHERE id = ?", [author_id]);
    if (!authors.length) {
      return res.status(400).json({ error: "El autor indicado no existe" });
    }

    const [result] = await db.execute(
      "INSERT INTO posts (title, description, category, author_id) VALUES (?, ?, ?, ?)",
      [title.trim(), description.trim(), category.trim(), author_id]
    );

    const [posts] = await db.execute(`${postSelect} WHERE p.id = ?`, [result.insertId]);
    res.status(201).json(formatPost(posts[0]));
  } catch (error) {
    next(error);
  }
}

module.exports = { getPosts, getPostById, createPost };
