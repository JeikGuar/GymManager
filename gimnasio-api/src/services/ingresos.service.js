import { prisma } from '../db.js';
import { eventos } from '../eventos.js';

export async function registrar({ usuarioId }) {
  const usuario = await prisma.usuario.findUnique({ where: { id: usuarioId }, include: { cliente: true, entrenador: true } });
  let permitido = usuario?.estado === 'ACTIVO';
  let membresia = null;
  let motivoRechazo = null;
  if (!usuario) { permitido = false; motivoRechazo = 'Usuario no encontrado'; }
  else if (usuario.rol === 'CLIENTE') {
    membresia = await prisma.membresia.findFirst({ where: { clienteId: usuario.cliente?.id, estado: 'ACTIVA', fechaInicio: { lte: new Date() }, fechaFin: { gte: new Date() } }, orderBy: { fechaFin: 'desc' } });
    permitido = Boolean(membresia);
    if (!permitido) motivoRechazo = 'El cliente no tiene una membresía vigente';
  } else if (usuario.rol === 'ENTRENADOR' && usuario.entrenador?.estadoContrato !== 'ACTIVO') {
    permitido = false; motivoRechazo = 'El contrato del entrenador no está activo';
  }
  const ingreso = await prisma.ingreso.create({ data: { usuarioId, membresiaId: membresia?.id, resultado: permitido ? 'PERMITIDO' : 'RECHAZADO', motivoRechazo } });
  eventos.emit('ingreso.registrado', ingreso);
  return { permitido, motivo: motivoRechazo, ingreso };
}
