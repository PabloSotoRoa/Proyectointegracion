import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import usuariosRoutes from "./routes/usuarios.js";
import furgonesRoutes from "./routes/furgones.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Ruta a la carpeta "public"
const publicPath = path.resolve(__dirname, "../public");

// archivos estáticos (HTML, CSS, JS)
app.use(express.static(publicPath));

// Páginas principales
app.get("/", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.get("/programas", (req, res) => {
  res.sendFile(path.join(publicPath, "programas.html"));
});

app.get("/contacto", (req, res) => {
  res.sendFile(path.join(publicPath, "contacto.html"));
});

// ruta para la página de registro
app.get("/registro", (req, res) => {
  res.sendFile(path.join(publicPath, "registro.html"));
});

// Rutas API
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/furgones", furgonesRoutes);

// Fallback si no existe otra ruta
app.use((req, res) => {
  res.status(404).send("Página no encontrada");
});

export default app;









