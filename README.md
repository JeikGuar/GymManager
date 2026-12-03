# GymManager

API REST para administrar un gimnasio: clientes, entrenadores, planes, membresias, pagos, autenticacion, control de ingreso y notificaciones.

## Puesta en marcha

Requisitos: Node.js 22+ y Docker Desktop.

```powershell
Copy-Item gimnasio-api/.env.example gimnasio-api/.env
docker compose up --build -d
docker compose exec core npx prisma db seed
```

La unica puerta publica es `http://localhost:4000`. Usuario administrador de prueba: `admin@gymmanager.co` / `Admin123!`.

Para desarrollo local, entra a `gimnasio-api`, instala dependencias y ejecuta `npx prisma migrate deploy` y `npm run dev`.

## Funcionalidades de las semanas 6 a 12

- PostgreSQL + Prisma 7 con migraciones, seed y relaciones entre clientes, planes, pagos, membresias e ingresos.
- Registro/login con bcrypt, JWT y roles `ADMIN`, `ENTRENADOR` y `CLIENTE`.
- Compra transaccional de membresias contra el microservicio de pagos.
- Control de ingreso segun membresia vigente o contrato activo.
- Notificaciones por correo SMTP opcional, carga de imagenes y almacenamiento persistente.
- Eventos Socket.IO: `membresia.creada` e `ingreso.registrado`.
- Microservicios de pagos/notificaciones y gateway como unica puerta publica.
- Docker Compose con healthchecks, volumen PostgreSQL, volumen de archivos y Redis para cachear reportes.

## Endpoints principales

| Metodo | Ruta | Uso |
|---|---|---|
| POST | `/api/auth/registro` | Crear cuenta de cliente |
| POST | `/api/auth/login` | Obtener JWT |
| GET | `/api/auth/me` | Perfil autenticado |
| GET/POST | `/api/membresias` y `/api/membresias/comprar` | Consultar/comprar membresias |
| POST | `/api/ingresos` | Registrar intento de ingreso |
| POST | `/api/archivos` | Subir imagen multipart |
| GET | `/api/reportes/ingresos-dia` | Reporte admin con Redis |
| GET | `/salud` | Healthcheck |

## Estructura

```text
gimnasio-api/              Core Express + Prisma
servicios/pagos/           Pasarela simulada
servicios/notificaciones/  Servicio externo de notificaciones
servicios/gateway/         Unica puerta HTTP/WebSocket
docker-compose.yml         PostgreSQL, Redis y todos los servicios
Documentacion/             Diagramas del dominio
```
