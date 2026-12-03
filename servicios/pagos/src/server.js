import express from 'express';
import { randomUUID } from 'node:crypto';
const app = express();
app.use(express.json());
app.get('/salud', (req, res) => res.json({ estado: 'ok', servicio: 'pagos' }));
app.post('/pagos', (req, res) => {
  const monto = Number(req.body.monto);
  if (!Number.isInteger(monto) || monto <= 0) return res.status(400).json({ aprobado: false, error: 'Monto inválido' });
  res.status(201).json({ aprobado: true, referencia: `PAG-${randomUUID()}`, monto, proveedor: 'simulado' });
});
app.listen(Number(process.env.PORT || 4002), () => console.log('Servicio de pagos escuchando'));
