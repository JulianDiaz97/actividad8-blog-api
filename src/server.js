require("dotenv").config();

const app = require("./app");
const db = require("./config/database");

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await db.query("SELECT 1");
    app.listen(port, () => {
      console.log(`Servidor disponible en http://localhost:${port}/api`);
    });
  } catch (error) {
    console.error("No se ha podido conectar con MySQL:", error.message);
    process.exit(1);
  }
}

startServer();
