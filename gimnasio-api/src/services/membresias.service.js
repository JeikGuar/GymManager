import { randomUUID } from 'node:crypto';
import { prisma } from '../db.js';
import { eventos } from '../eventos.js';
import { datosInvalidos, noEncontrado } from '../errores.js';

async function cobrar({ monto, metodo }) {
  const url = process.env.PAGOS_URL;
  if (url) {
    const respuesta = await fetch(`${url}/pagos`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ monto, metodo }) });
    if (!respuesta.ok) throw datosInvalidos('La pasarela rechazó el pago');
    return respuesta.json();
  }
  return { aprobado: true, referencia: `SIM-${randomUUID()}` };
}

export function listar({ clienteId, estado } = {}) {
  return prisma.membresia.findMany({
    where: { clienteId, estado },
    include: { cliente: { select: { id: true, nombre: true, correo: true } }, plan: true, pago: true },
    orderBy: { fechaInicio: 'desc' },
  });
}

export async function obtenerVigente(clienteId) {
  const membresia = await prisma.membresia.findFirst({
    where: { clienteId, estado: 'ACTIVA', fechaInicio: { lte: new Date() }, fechaFin: { gte: new Date() } },
    include: { plan: true, pago: true }, orderBy: { fechaFin: 'desc' },
  });
  return membresia;
}

export async function comprar({ clienteId, planId, metodo = 'TARJETA' }) {
  const [cliente, plan] = await Promise.all([
    prisma.cliente.findUnique({ where: { id: clienteId } }),
    prisma.plan.findUnique({ where: { id: planId } }),
  ]);
  if (!cliente) throw noEncontrado(`No existe un cliente con id ${clienteId}`);
  if (!plan) throw noEncontrado(`No existe un plan con id ${planId}`);
  const cobro = await cobrar({ monto: plan.precio, metodo });
  if (!cobro.aprobado) throw datosInvalidos('El pago fue rechazado');
  const inicio = new Date();
  const fin = new Date(inicio);
  fin.setDate(fin.getDate() + plan.duracionDias);
  const membresia = await prisma.$transaction(async (tx) => {
    const pago = await tx.pago.create({ data: { monto: plan.precio, metodo, estado: 'APROBADO', referenciaTransaccion: cobro.referencia } });
    return tx.membresia.create({ data: { clienteId, planId, pagoId: pago.id, fechaInicio: inicio, fechaFin: fin }, include: { plan: true, pago: true } });
  });
  eventos.emit('membresia.creada', { membresia, cliente });
  return membresia;
}
