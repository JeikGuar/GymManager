import * as servicio from '../services/membresias.service.js';

export async function listar(req, res, next) {
  try { res.json(await servicio.listar({ clienteId: req.query.clienteId ? Number(req.query.clienteId) : undefined, estado: req.query.estado })); } catch (e) { next(e); }
}
export async function vigente(req, res, next) {
  try { const m = await servicio.obtenerVigente(Number(req.params.clienteId)); res.json(m || { vigente: false }); } catch (e) { next(e); }
}
export async function comprar(req, res, next) {
  try { res.status(201).json(await servicio.comprar({ ...req.body, clienteId: Number(req.body.clienteId), planId: Number(req.body.planId) })); } catch (e) { next(e); }
}
