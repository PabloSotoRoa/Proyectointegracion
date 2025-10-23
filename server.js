import app from "./src/app.js";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

const PORT = process.env.PORT || 3000;

//verifica la conexión a la base de datos
const verificarConexionDB = async () => {
  try {
    const db = await mysql.createConnection({
      host: process.env.DB_HOST || "127.0.0.1",
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "root",
      database: process.env.DB_NAME || "sistema_jardines",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log(" Conectado correctamente a la base de datos MySQL");

    // Cerramos la conexión temporal (las rutas usarán su propio pool)
    await db.end();

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT || 3000}`);
    });
  } catch (error) {
    console.error("Error al conectar con la base de datos:", error.message);
    process.exit(1); // Detiene la ejecución si la conexión falla
  }
};

// Llamar a la función para iniciar
verificarConexionDB();


