import { createClient } from 'redis';

const cliente = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
let disponible = false;
cliente.on('ready', () => { disponible = true; console.log('[redis] conectado'); });
cliente.on('error', () => { disponible = false; });
cliente.connect().catch(() => {});
export async function leer(clave) { return disponible ? cliente.get(clave) : null; }
export async function guardar(clave, valor, segundos = 60) { if (disponible) await cliente.set(clave, valor, { EX: segundos }); }
export async function borrar(clave) { if (disponible) await cliente.del(clave); }
