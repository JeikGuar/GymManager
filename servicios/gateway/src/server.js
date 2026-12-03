import express from 'express';
import http from 'node:http';
import httpProxy from 'http-proxy';

const app = express();
const servidor = http.createServer(app);
const proxy = httpProxy.createProxyServer({ changeOrigin: true });
const coreUrl = process.env.CORE_URL || 'http://localhost:3000';
app.get('/salud', (req, res) => res.json({ estado: 'ok', servicio: 'gateway' }));
app.use((req, res) => proxy.web(req, res, { target: coreUrl }, (error) => res.status(502).json({ error: 'El servicio principal no está disponible', detalle: error.message })));
servidor.on('upgrade', (req, socket, head) => proxy.ws(req, socket, head, { target: coreUrl }));
servidor.listen(Number(process.env.PORT || 4000), () => console.log(`Gateway escuchando en http://localhost:${process.env.PORT || 4000}`));
