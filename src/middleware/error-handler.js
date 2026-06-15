function notFound(req, res) {
  res.status(404).json({
    error: "Ruta no encontrada",
    path: req.originalUrl,
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ error: "El email ya esta registrado" });
  }

  if (error.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "El autor indicado no existe" });
  }

  res.status(500).json({ error: "Error interno del servidor" });
}

module.exports = { notFound, errorHandler };
