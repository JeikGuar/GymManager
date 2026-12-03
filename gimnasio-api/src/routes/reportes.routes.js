import { Router } from 'express';
import { autenticar, exigirRoles } from '../middlewares/autenticacion.js';
import { ingresosDelDia } from '../services/reportes.service.js';
const router = Router();
router.get('/ingresos-dia', autenticar, exigirRoles('ADMIN'), async (req, res, next) => { try { res.json(await ingresosDelDia()); } catch (e) { next(e); } });
export default router;
