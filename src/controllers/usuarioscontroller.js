import db from "../database/db.js";

export const obtenerUsuarios = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, nombre, correo, rol, creado_en FROM usuarios");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener usuarios", error: err.message });
  }
};
