import * as servicio from '../services/ingresos.service.js';
export async function registrar(req, res, next) { try { res.status(201).json(await servicio.registrar({ usuarioId: Number(req.body.usuarioId ?? req.usuario.id) })); } catch (e) { next(e); } }
