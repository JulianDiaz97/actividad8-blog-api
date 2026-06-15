const db = require("../config/database");

async function getAuthors(req, res, next) {
  try {
    const [authors] = await db.query(
      "SELECT id, name, email, image FROM authors ORDER BY id"
    );
    res.json(authors);
  } catch (error) {
    next(error);
  }
}

async function getAuthorById(req, res, next) {
  try {
    const [authors] = await db.execute(
      "SELECT id, name, email, image FROM authors WHERE id = ?",
      [req.params.id]
    );

    if (!authors.length) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }

    res.json(authors[0]);
  } catch (error) {
    next(error);
  }
}

async function createAuthor(req, res, next) {
  const { name, email, image = null } = req.body;

  if (!name?.trim() || !email?.trim()) {
    return res.status(400).json({ error: "Los campos name y email son obligatorios" });
  }

  try {
    const [result] = await db.execute(
      "INSERT INTO authors (name, email, image) VALUES (?, ?, ?)",
      [name.trim(), email.trim(), image]
    );

    const [authors] = await db.execute(
      "SELECT id, name, email, image FROM authors WHERE id = ?",
      [result.insertId]
    );
    res.status(201).json(authors[0]);
  } catch (error) {
    next(error);
  }
}

async function getPostsByAuthor(req, res, next) {
  try {
    const [authors] = await db.execute(
      "SELECT id, name, email, image FROM authors WHERE id = ?",
      [req.params.id]
    );

    if (!authors.length) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }

    const [posts] = await db.execute(
      `SELECT id, title, description, creation_date, category
       FROM posts
       WHERE author_id = ?
       ORDER BY creation_date DESC`,
      [req.params.id]
    );

    res.json({ ...authors[0], posts });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAuthors, getAuthorById, createAuthor, getPostsByAuthor };
