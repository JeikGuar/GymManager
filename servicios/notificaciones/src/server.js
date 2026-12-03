import express from 'express';
const app = express();
app.use(express.json());
app.get('/salud', (req, res) => res.json({ estado: 'ok', servicio: 'notificaciones' }));
app.post('/notificaciones/email', (req, res) => { console.log('[notificaciones]', req.body); res.status(202).json({ aceptada: true, simulada: true }); });
app.listen(Number(process.env.PORT || 4003), () => console.log('Servicio de notificaciones escuchando'));
