import { Router } from 'express';
import multer from 'multer';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { autenticar } from '../middlewares/autenticacion.js';

mkdirSync('uploads', { recursive: true });
const upload = multer({ dest: 'uploads/', limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, /^image\/(jpeg|png|webp)$/.test(file.mimetype)) });
const router = Router();
router.post('/', autenticar, upload.single('archivo'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Adjunte una imagen JPEG, PNG o WEBP' });
  res.status(201).json({ nombre: req.file.filename, ruta: `/uploads/${path.basename(req.file.path)}`, tipo: req.file.mimetype, bytes: req.file.size });
});
export default router;
