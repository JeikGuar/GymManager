import bcrypt from 'bcryptjs';
import { prisma } from '../src/db.js';

async function main() {
  const admin = await prisma.usuario.upsert({
    where: { correo: 'admin@gymmanager.co' }, update: {},
    create: { nombre: 'Administrador', correo: 'admin@gymmanager.co', passwordHash: await bcrypt.hash('Admin123!', 12), rol: 'ADMIN' },
  });
  const clienteUsuario = await prisma.usuario.upsert({
    where: { correo: 'laura@correo.com' }, update: {},
    create: { nombre: 'Laura Gómez', correo: 'laura@correo.com', passwordHash: await bcrypt.hash('Cliente123!', 12), rol: 'CLIENTE' },
  });
  const clientes = [
    { nombre: 'Laura Gómez', documentoIdentidad: '1053800111', correo: 'laura@correo.com', telefono: '3001112233', usuarioId: clienteUsuario.id },
    { nombre: 'Andrés Ríos', documentoIdentidad: '1053800222', correo: 'andres@correo.com', telefono: '3004445566' },
    { nombre: 'Camila Duque', documentoIdentidad: '1053800333', correo: 'camila@correo.com', estado: 'INACTIVO' },
  ];
  for (const cliente of clientes) await prisma.cliente.upsert({ where: { documentoIdentidad: cliente.documentoIdentidad }, update: { usuarioId: cliente.usuarioId }, create: cliente });
  const entrenadores = [
    { nombre: 'Mateo Herrera', documentoIdentidad: '75080444', correo: 'mateo@gym.com', telefono: '3107778899', especialidad: 'Funcional', fechaContratacion: new Date('2024-02-01') },
    { nombre: 'Sara Montoya', documentoIdentidad: '30300555', correo: 'sara@gym.com', telefono: '3151234567', especialidad: 'Yoga', fechaContratacion: new Date('2023-08-15'), estadoContrato: 'INACTIVO' },
  ];
  for (const entrenador of entrenadores) await prisma.entrenador.upsert({ where: { documentoIdentidad: entrenador.documentoIdentidad }, update: {}, create: entrenador });
  const planes = [
    { nombre: 'Mensual', descripcion: 'Acceso ilimitado por 30 dias', duracionDias: 30, precio: 90000, beneficios: 'Zona de pesas y cardio' },
    { nombre: 'Trimestral', descripcion: 'Acceso ilimitado por 90 dias', duracionDias: 90, precio: 240000, beneficios: 'Pesas, cardio y clases grupales' },
    { nombre: 'Anual', descripcion: 'Acceso ilimitado por 365 dias', duracionDias: 365, precio: 850000, beneficios: 'Todo incluido y valoracion fisica' },
  ];
  for (const plan of planes) await prisma.plan.upsert({ where: { nombre: plan.nombre }, update: plan, create: plan });
  console.log(`Seed completado. Admin: ${admin.correo} / Admin123!`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
