import * as servicio from '../services/auth.service.js';

export async function registrar(req, res, next) {
  try { res.status(201).json(await servicio.registrar(req.body)); } catch (e) { next(e); }
}

export async function login(req, res, next) {
  try { res.json(await servicio.login(req.body.correo, req.body.password)); } catch (e) { next(e); }
}

export function perfil(req, res) {
  const { id, nombre, correo, rol, estado } = req.usuario;
  res.json({ id, nombre, correo, rol, estado });
}
