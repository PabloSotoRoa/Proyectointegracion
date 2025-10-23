import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const SECRET = process.env.JWT_SECRET;

export const requireAuth = (roles = []) => (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No autorizado" });

  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload;
    if (roles.length && !roles.includes(payload.rol)) return res.status(403).json({ message: "Rol no autorizado" });
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido", error: err.message });
  }
};
