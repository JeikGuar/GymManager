CREATE TYPE "Rol" AS ENUM ('ADMIN', 'ENTRENADOR', 'CLIENTE');
CREATE TYPE "EstadoMembresia" AS ENUM ('ACTIVA', 'VENCIDA', 'CANCELADA');
CREATE TYPE "EstadoPago" AS ENUM ('PENDIENTE', 'APROBADO', 'RECHAZADO');
CREATE TYPE "MetodoPago" AS ENUM ('TARJETA', 'PSE', 'EFECTIVO');
CREATE TYPE "ResultadoIngreso" AS ENUM ('PERMITIDO', 'RECHAZADO');

CREATE TABLE "Usuario" (
  "id" SERIAL NOT NULL,
  "nombre" TEXT NOT NULL,
  "correo" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "rol" "Rol" NOT NULL DEFAULT 'CLIENTE',
  "estado" "EstadoUsuario" NOT NULL DEFAULT 'ACTIVO',
  "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Usuario_correo_key" ON "Usuario"("correo");

ALTER TABLE "Cliente" ADD COLUMN "usuarioId" INTEGER;
ALTER TABLE "Entrenador" ADD COLUMN "usuarioId" INTEGER;
CREATE UNIQUE INDEX "Cliente_usuarioId_key" ON "Cliente"("usuarioId");
CREATE UNIQUE INDEX "Entrenador_usuarioId_key" ON "Entrenador"("usuarioId");
ALTER TABLE "Cliente" ADD CONSTRAINT "Cliente_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Entrenador" ADD CONSTRAINT "Entrenador_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "Pago" (
  "id" SERIAL NOT NULL,
  "monto" INTEGER NOT NULL,
  "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "metodo" "MetodoPago" NOT NULL,
  "estado" "EstadoPago" NOT NULL DEFAULT 'PENDIENTE',
  "referenciaTransaccion" TEXT NOT NULL,
  CONSTRAINT "Pago_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Pago_referenciaTransaccion_key" ON "Pago"("referenciaTransaccion");

CREATE TABLE "Membresia" (
  "id" SERIAL NOT NULL,
  "clienteId" INTEGER NOT NULL,
  "planId" INTEGER NOT NULL,
  "pagoId" INTEGER NOT NULL,
  "fechaInicio" TIMESTAMP(3) NOT NULL,
  "fechaFin" TIMESTAMP(3) NOT NULL,
  "estado" "EstadoMembresia" NOT NULL DEFAULT 'ACTIVA',
  CONSTRAINT "Membresia_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Membresia_pagoId_key" ON "Membresia"("pagoId");
CREATE INDEX "Membresia_clienteId_fechaFin_idx" ON "Membresia"("clienteId", "fechaFin");
ALTER TABLE "Membresia" ADD CONSTRAINT "Membresia_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Membresia" ADD CONSTRAINT "Membresia_planId_fkey" FOREIGN KEY ("planId") REFERENCES "Plan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Membresia" ADD CONSTRAINT "Membresia_pagoId_fkey" FOREIGN KEY ("pagoId") REFERENCES "Pago"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "Ingreso" (
  "id" SERIAL NOT NULL,
  "usuarioId" INTEGER NOT NULL,
  "membresiaId" INTEGER,
  "fechaHora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "resultado" "ResultadoIngreso" NOT NULL,
  "motivoRechazo" TEXT,
  CONSTRAINT "Ingreso_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "Ingreso_fechaHora_idx" ON "Ingreso"("fechaHora");
ALTER TABLE "Ingreso" ADD CONSTRAINT "Ingreso_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Ingreso" ADD CONSTRAINT "Ingreso_membresiaId_fkey" FOREIGN KEY ("membresiaId") REFERENCES "Membresia"("id") ON DELETE SET NULL ON UPDATE CASCADE;
