import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../db.js';
import { conflicto, datosInvalidos } from '../errores.js';

const secreto = process.env.JWT_SECRET || 'desarrollo-inseguro-cambiar';

function tokenPara(usuario) {
  return jwt.sign({ sub: usuario.id, rol: usuario.rol }, secreto, { expiresIn: '8h' });
}

export async function registrar({ nombre, correo, password, rol = 'CLIENTE' }) {
  const existe = await prisma.usuario.findUnique({ where: { correo } });
  if (existe) throw conflicto('Ya existe un usuario con ese correo');
  if (rol !== 'CLIENTE') throw datosInvalidos('El registro público solo permite el rol CLIENTE');
  const usuario = await prisma.usuario.create({
    data: { nombre, correo, passwordHash: await bcrypt.hash(password, 12), rol },
  });
  return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol, token: tokenPara(usuario) };
}

export async function login(correo, password) {
  const usuario = await prisma.usuario.findUnique({ where: { correo } });
  if (!usuario || !(await bcrypt.compare(password, usuario.passwordHash))) {
    throw datosInvalidos('Correo o contraseña incorrectos');
  }
  return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol, token: tokenPara(usuario) };
}
