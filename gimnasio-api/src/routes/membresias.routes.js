import { Router } from 'express';
import { body, query, param } from 'express-validator';
import * as controlador from '../controllers/membresias.controller.js';
import { autenticar, exigirRoles } from '../middlewares/autenticacion.js';
import { validar } from '../middlewares/validar.js';

const router = Router();
router.use(autenticar);
router.get('/', query('estado').optional().isIn(['ACTIVA', 'VENCIDA', 'CANCELADA']), query('clienteId').optional().isInt({ min: 1 }), validar, controlador.listar);
router.get('/vigente/:clienteId', param('clienteId').isInt({ min: 1 }), validar, controlador.vigente);
router.post('/comprar', exigirRoles('ADMIN', 'CLIENTE'), [body('clienteId').isInt({ min: 1 }), body('planId').isInt({ min: 1 }), body('metodo').optional().isIn(['TARJETA', 'PSE', 'EFECTIVO']), validar], controlador.comprar);
export default router;
