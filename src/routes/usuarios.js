import { Router } from "express";
import { obtenerUsuarios } from "../controllers/usuarioscontroller.js";
import { requireAuth } from "../middleware/authmiddleware.js";

const router = Router();
router.get("/", requireAuth(["admin", "educadora"]), obtenerUsuarios);

export default router;
