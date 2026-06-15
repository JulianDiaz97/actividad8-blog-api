const express = require("express");
const {
  getAuthors,
  getAuthorById,
  createAuthor,
  getPostsByAuthor,
} = require("../controllers/authors.controller");

const router = express.Router();

router.get("/", getAuthors);
router.get("/:id/posts", getPostsByAuthor);
router.get("/:id", getAuthorById);
router.post("/", createAuthor);

module.exports = router;
