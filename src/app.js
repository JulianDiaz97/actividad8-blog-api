const express = require("express");
const authorsRoutes = require("./routes/authors.routes");
const postsRoutes = require("./routes/posts.routes");
const { notFound, errorHandler } = require("./middleware/error-handler");

const app = express();

app.use(express.json());

app.get("/api", (req, res) => {
  res.json({ message: "Blog API funcionando correctamente" });
});

app.use("/api/authors", authorsRoutes);
app.use("/api/posts", postsRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
