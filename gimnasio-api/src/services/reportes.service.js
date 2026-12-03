import { prisma } from '../db.js';
import { leer, guardar } from '../cache.js';

export async function ingresosDelDia() {
  const clave = `reporte:ingresos:${new Date().toISOString().slice(0, 10)}`;
  const anterior = await leer(clave);
  if (anterior) return { ...JSON.parse(anterior), origen: 'cache' };
  const fecha = new Date();
  const inicio = new Date(fecha); inicio.setHours(0, 0, 0, 0);
  const fin = new Date(inicio); fin.setDate(fin.getDate() + 1);
  const datos = { fecha: inicio.toISOString().slice(0, 10), ingresos: await prisma.ingreso.count({ where: { fechaHora: { gte: inicio, lt: fin } } }) };
  await guardar(clave, JSON.stringify(datos), 60);
  return { ...datos, origen: 'postgres' };
}
