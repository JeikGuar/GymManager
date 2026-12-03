import jwt from 'jsonwebtoken';
import { prisma } from '../db.js';

const secreto = process.env.JWT_SECRET || 'desarrollo-inseguro-cambiar';

export async function autenticar(req, res, next) {
  try {
    const encabezado = req.headers.authorization || '';
    const token = encabezado.startsWith('Bearer ') ? encabezado.slice(7) : null;
    if (!token) return res.status(401).json({ error: 'Se requiere un token Bearer' });
    const datos = jwt.verify(token, secreto);
    const usuario = await prisma.usuario.findUnique({ where: { id: datos.sub } });
    if (!usuario || usuario.estado !== 'ACTIVO') return res.status(401).json({ error: 'Token inválido o usuario inactivo' });
    req.usuario = usuario;
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

export const exigirRoles = (...roles) => (req, res, next) => {
  if (!req.usuario || !roles.includes(req.usuario.rol)) {
    return res.status(403).json({ error: 'No tiene permisos para esta operación' });
  }
  next();
};
