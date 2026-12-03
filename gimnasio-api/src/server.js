import app from './app.js';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { eventos } from './eventos.js';

const puerto = Number(process.env.PORT || 3000);
const servidor = createServer(app);
const io = new Server(servidor, { cors: { origin: process.env.CORS_ORIGIN?.split(',') || '*' } });

io.on('connection', (socket) => {
  socket.on('unirse', (sala) => {
    if (typeof sala === 'string' && /^[a-z0-9:_-]{1,60}$/i.test(sala)) socket.join(sala);
  });
});
eventos.on('membresia.creada', (dato) => io.emit('membresia.creada', dato));
eventos.on('ingreso.registrado', (dato) => io.emit('ingreso.registrado', dato));

servidor.listen(puerto, () => console.log(`API Gimnasio escuchando en http://localhost:${puerto}`));
