import db from "../database/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const register = async (req, res) => {
  try {
    const { nombre, correo, password, rol } = req.body;
    if (!nombre || !correo || !password) return res.status(400).json({ message: "Faltan campos" });

    const [exists] = await db.query("SELECT id FROM usuarios WHERE correo = ?", [correo]);
    if (exists.length) return res.status(400).json({ message: "Correo ya registrado" });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.query("INSERT INTO usuarios (nombre, correo, password, rol) VALUES (?, ?, ?, ?)", [nombre, correo, hash, rol || "apoderado"]);

    return res.status(201).json({ id: result.insertId, nombre, correo, rol: rol || "apoderado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error en registro", error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { correo, password } = req.body;
    if (!correo || !password) return res.status(400).json({ message: "Faltan credenciales" });

    const [rows] = await db.query("SELECT * FROM usuarios WHERE correo = ?", [correo]);
    if (!rows.length) return res.status(401).json({ message: "Credenciales inválidas" });

    const user = rows[0];

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

    const token = jwt.sign({ id: user.id, correo: user.correo, rol: user.rol }, JWT_SECRET, { expiresIn: "8h" });
    res.json({ token, user: { id: user.id, nombre: user.nombre, correo: user.correo, rol: user.rol } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error en login", error: err.message });
  }
};
