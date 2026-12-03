import { Router } from 'express';
import { body } from 'express-validator';
import * as controlador from '../controllers/ingresos.controller.js';
import { autenticar, exigirRoles } from '../middlewares/autenticacion.js';
import { validar } from '../middlewares/validar.js';
const router = Router();
router.use(autenticar);
router.post('/', exigirRoles('ADMIN', 'CLIENTE', 'ENTRENADOR'), body('usuarioId').optional().isInt({ min: 1 }), validar, controlador.registrar);
export default router;
