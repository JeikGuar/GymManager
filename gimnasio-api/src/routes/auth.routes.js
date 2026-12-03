import { Router } from 'express';
import { body } from 'express-validator';
import * as controlador from '../controllers/auth.controller.js';
import { autenticar } from '../middlewares/autenticacion.js';
import { validar } from '../middlewares/validar.js';

const router = Router();
const reglas = [
  body('nombre').if(body('nombre').exists()).isString().trim().isLength({ min: 2, max: 80 }),
  body('correo').isEmail().normalizeEmail({ gmail_remove_dots: false }),
  body('password').isString().isLength({ min: 8 }).withMessage('La contraseña debe tener mínimo 8 caracteres'),
  validar,
];

router.post('/registro', reglas, controlador.registrar);
router.post('/login', [body('correo').isEmail(), body('password').isString().notEmpty(), validar], controlador.login);
router.get('/me', autenticar, controlador.perfil);

export default router;
