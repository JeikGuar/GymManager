import nodemailer from 'nodemailer';
import { eventos } from '../eventos.js';

const transporte = process.env.SMTP_HOST
  ? nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_SECURE === 'true', auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined })
  : null;

export async function enviarConfirmacion({ cliente, membresia }) {
  const mensaje = { from: process.env.SMTP_FROM || 'no-reply@gymmanager.local', to: cliente.correo, subject: 'Membresía confirmada', text: `Hola ${cliente.nombre}, tu membresía ${membresia.plan.nombre} está activa hasta ${membresia.fechaFin.toISOString()}.` };
  if (!transporte) { console.log('[notificaciones] modo simulado:', mensaje); return { simulado: true }; }
  return transporte.sendMail(mensaje);
}

eventos.on('membresia.creada', ({ cliente, membresia }) => enviarConfirmacion({ cliente, membresia }).catch((e) => console.error('[notificaciones]', e.message)));
