import { Router } from "express";
import { obtenerFurgones, actualizarUbicacion } from "../controllers/furgonescontroller.js";
import { requireAuth } from "../middleware/authmiddleware.js";

const router = Router();
router.get("/", obtenerFurgones);
router.post("/ubicacion", requireAuth(["chofer","admin"]), actualizarUbicacion); // chofer o admin puede actualizar

export default router;
