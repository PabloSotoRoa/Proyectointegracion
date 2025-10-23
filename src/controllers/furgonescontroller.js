import db from "../database/db.js";

export const obtenerFurgones = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, patente, nombre, ultima_lat, ultima_lng, actualizado_en FROM furgones");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Error furgones", error: err.message });
  }
};

// endpoint para actualizar ubicación 
export const actualizarUbicacion = async (req, res) => {
  try {
    const { id, lat, lng } = req.body;
    if (!id || !lat || !lng) return res.status(400).json({ message: "Faltan datos" });
    const [result] = await db.query("UPDATE furgones SET ultima_lat = ?, ultima_lng = ?, actualizado_en = NOW() WHERE id = ?", [lat, lng, id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ message: "Error al actualizar", error: err.message });
  }
};
