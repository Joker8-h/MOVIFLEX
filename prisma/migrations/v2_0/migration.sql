/*
  Warnings:

  - You are about to drop the column `fecha` on the `calificacion` table. All the data in the column will be lost.
  - You are about to drop the column `puntuacion` on the `calificacion` table. All the data in the column will be lost.
  - You are about to drop the column `servicio_idServicio` on the `calificacion` table. All the data in the column will be lost.
  - You are about to alter the column `comentario` on the `calificacion` table. The data in that column could be lost. The data in that column will be cast from `VarChar(500)` to `VarChar(191)`.
  - You are about to drop the column `clientes_idClientes` on the `cancelacion` table. All the data in the column will be lost.
  - You are about to drop the column `descripcion` on the `cancelacion` table. All the data in the column will be lost.
  - You are about to drop the column `fecha` on the `cancelacion` table. All the data in the column will be lost.
  - You are about to drop the column `motor` on the `cancelacion` table. All the data in the column will be lost.
  - You are about to drop the column `tipo` on the `cancelacion` table. All the data in the column will be lost.
  - You are about to drop the column `clientes_idClientes` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `conductores_idConductores` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `creado` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `img_mensaje` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `mensaje` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `servicio_idServicio` on the `chat` table. All the data in the column will be lost.
  - You are about to drop the column `Apellidos` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `Cedula` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `Contrasenia` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `Email` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `FotoPerfil` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `Nombres` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `Telefono` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `clientes` table. All the data in the column will be lost.
  - You are about to drop the column `Apellidos` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Contrasenia` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Documentacion` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Email` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Estado` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `FotoConductor` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Login` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Nombres` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `Telefono` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `clientes_idClientes` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `conductores` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `conductores` table. All the data in the column will be lost.
  - The primary key for the `emergencias` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `clientes_idClientes` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `conductores_idConductores` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `fecha_cierre` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `fecha_inicio` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `nivel_riesgo` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `servicio_idServicio` on the `emergencias` table. All the data in the column will be lost.
  - You are about to drop the column `tipo` on the `emergencias` table. All the data in the column will be lost.
  - You are about to alter the column `estado` on the `emergencias` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(8))` to `VarChar(191)`.
  - The primary key for the `pagos` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `clientes_idClientes` on the `pagos` table. All the data in the column will be lost.
  - You are about to drop the column `estado` on the `pagos` table. All the data in the column will be lost.
  - You are about to drop the column `fecha` on the `pagos` table. All the data in the column will be lost.
  - You are about to drop the column `idPagos` on the `pagos` table. All the data in the column will be lost.
  - You are about to drop the column `metodo` on the `pagos` table. All the data in the column will be lost.
  - You are about to drop the column `numero_transaccion` on the `pagos` table. All the data in the column will be lost.
  - You are about to drop the column `servicio_idServicio` on the `pagos` table. All the data in the column will be lost.
  - You are about to alter the column `monto` on the `pagos` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Double`.
  - You are about to drop the column `Comentario` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `CostoBase` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `Destino` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `Distancia` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `Fecha` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `Origen` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `Requerimiento` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `clientes_idClientes` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `conductores_idConductores` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `vehiculo_idVehiculo` on the `servicio` table. All the data in the column will be lost.
  - You are about to drop the column `Color` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the column `Marca` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the column `Modelo` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the column `Placa` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the column `Tipo` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the column `conductores_idConductores` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `vehiculo` table. All the data in the column will be lost.
  - You are about to drop the `alertas_vehiculo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `bitacora_soporte` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `clientes_has_calificacion` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `conductores_has_calificacion` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `configuracion_seguridad` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `contactos_emergencia` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `deteccion_ia` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `eventos_sistema` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `historial_llamadas` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `notificaciones_autoridades` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `palabras_clave` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `roles_usuarios` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `soporte_emergencia` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tipos_servicio` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ubicacion_emergencia` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `usuarios_sistema` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[servicioId]` on the table `Cancelacion` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[telefono]` on the table `Clientes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[correo]` on the table `Clientes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[licencia]` on the table `Conductores` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[telefono]` on the table `Conductores` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[placa]` on the table `Vehiculo` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[conductorId]` on the table `Vehiculo` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `valor` to the `Calificacion` table without a default value. This is not possible if the table is not empty.
  - Added the required column `canceladoPor` to the `Cancelacion` table without a default value. This is not possible if the table is not empty.
  - Added the required column `motivo` to the `Cancelacion` table without a default value. This is not possible if the table is not empty.
  - Added the required column `servicioId` to the `Cancelacion` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contenido` to the `Chat` table without a default value. This is not possible if the table is not empty.
  - Added the required column `remitente` to the `Chat` table without a default value. This is not possible if the table is not empty.
  - Added the required column `apellidos` to the `Clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombres` to the `Clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefono` to the `Clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `apellidos` to the `Conductores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `licencia` to the `Conductores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombres` to the `Conductores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefono` to the `Conductores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `idEmergencia` to the `Emergencias` table without a default value. This is not possible if the table is not empty.
  - Added the required column `idPago` to the `Pagos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `metodoPago` to the `Pagos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `servicioId` to the `Pagos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clienteId` to the `Servicio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `conductorId` to the `Servicio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoServicioId` to the `Servicio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `anio` to the `Vehiculo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `conductorId` to the `Vehiculo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `modelo` to the `Vehiculo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `placa` to the `Vehiculo` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `alertas_vehiculo` DROP FOREIGN KEY `alertas_vehiculo_vehiculo_idVehiculo_fkey`;

-- DropForeignKey
ALTER TABLE `bitacora_soporte` DROP FOREIGN KEY `bitacora_soporte_soporte_emergencia_id_fkey`;

-- DropForeignKey
ALTER TABLE `calificacion` DROP FOREIGN KEY `calificacion_servicio_idServicio_fkey`;

-- DropForeignKey
ALTER TABLE `cancelacion` DROP FOREIGN KEY `cancelacion_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `chat` DROP FOREIGN KEY `chat_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `chat` DROP FOREIGN KEY `chat_conductores_idConductores_fkey`;

-- DropForeignKey
ALTER TABLE `chat` DROP FOREIGN KEY `chat_servicio_idServicio_fkey`;

-- DropForeignKey
ALTER TABLE `clientes_has_calificacion` DROP FOREIGN KEY `clientes_has_calificacion_calificacionId_fkey`;

-- DropForeignKey
ALTER TABLE `clientes_has_calificacion` DROP FOREIGN KEY `clientes_has_calificacion_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `conductores` DROP FOREIGN KEY `conductores_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `conductores_has_calificacion` DROP FOREIGN KEY `conductores_has_calificacion_calificacionId_fkey`;

-- DropForeignKey
ALTER TABLE `conductores_has_calificacion` DROP FOREIGN KEY `conductores_has_calificacion_conductorId_fkey`;

-- DropForeignKey
ALTER TABLE `configuracion_seguridad` DROP FOREIGN KEY `configuracion_seguridad_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `contactos_emergencia` DROP FOREIGN KEY `contactos_emergencia_emergencias_id_fkey`;

-- DropForeignKey
ALTER TABLE `deteccion_ia` DROP FOREIGN KEY `deteccion_ia_emergencias_id_fkey`;

-- DropForeignKey
ALTER TABLE `emergencias` DROP FOREIGN KEY `emergencias_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `emergencias` DROP FOREIGN KEY `emergencias_conductores_idConductores_fkey`;

-- DropForeignKey
ALTER TABLE `emergencias` DROP FOREIGN KEY `emergencias_servicio_idServicio_fkey`;

-- DropForeignKey
ALTER TABLE `eventos_sistema` DROP FOREIGN KEY `eventos_sistema_usuarios_sistema_idUsuario_fkey`;

-- DropForeignKey
ALTER TABLE `historial_llamadas` DROP FOREIGN KEY `historial_llamadas_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `historial_llamadas` DROP FOREIGN KEY `historial_llamadas_conductores_idConductores_fkey`;

-- DropForeignKey
ALTER TABLE `historial_llamadas` DROP FOREIGN KEY `historial_llamadas_servicio_idServicio_fkey`;

-- DropForeignKey
ALTER TABLE `notificaciones_autoridades` DROP FOREIGN KEY `notificaciones_autoridades_emergencias_id_fkey`;

-- DropForeignKey
ALTER TABLE `pagos` DROP FOREIGN KEY `pagos_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `pagos` DROP FOREIGN KEY `pagos_servicio_idServicio_fkey`;

-- DropForeignKey
ALTER TABLE `palabras_clave` DROP FOREIGN KEY `palabras_clave_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `roles_usuarios` DROP FOREIGN KEY `roles_usuarios_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `roles_usuarios` DROP FOREIGN KEY `roles_usuarios_conductores_idConductores_fkey`;

-- DropForeignKey
ALTER TABLE `servicio` DROP FOREIGN KEY `servicio_clientes_idClientes_fkey`;

-- DropForeignKey
ALTER TABLE `servicio` DROP FOREIGN KEY `servicio_conductores_idConductores_fkey`;

-- DropForeignKey
ALTER TABLE `servicio` DROP FOREIGN KEY `servicio_vehiculo_idVehiculo_fkey`;

-- DropForeignKey
ALTER TABLE `soporte_emergencia` DROP FOREIGN KEY `soporte_emergencia_emergencias_id_fkey`;

-- DropForeignKey
ALTER TABLE `tipos_servicio` DROP FOREIGN KEY `tipos_servicio_servicio_idServicio_fkey`;

-- DropForeignKey
ALTER TABLE `ubicacion_emergencia` DROP FOREIGN KEY `ubicacion_emergencia_emergencias_id_fkey`;

-- DropForeignKey
ALTER TABLE `usuarios_sistema` DROP FOREIGN KEY `usuarios_sistema_roles_usuarios_idRol_fkey`;

-- DropForeignKey
ALTER TABLE `vehiculo` DROP FOREIGN KEY `vehiculo_conductores_idConductores_fkey`;

-- DropIndex
DROP INDEX `clientes_Email_idx` ON `clientes`;

-- DropIndex
DROP INDEX `clientes_Email_key` ON `clientes`;

-- DropIndex
DROP INDEX `clientes_Telefono_idx` ON `clientes`;

-- DropIndex
DROP INDEX `conductores_Email_idx` ON `conductores`;

-- DropIndex
DROP INDEX `conductores_Email_key` ON `conductores`;

-- DropIndex
DROP INDEX `vehiculo_Placa_idx` ON `vehiculo`;

-- DropIndex
DROP INDEX `vehiculo_Placa_key` ON `vehiculo`;

-- AlterTable
ALTER TABLE `calificacion` DROP COLUMN `fecha`,
    DROP COLUMN `puntuacion`,
    DROP COLUMN `servicio_idServicio`,
    ADD COLUMN `fechaCreacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `valor` INTEGER NOT NULL,
    MODIFY `comentario` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `cancelacion` DROP COLUMN `clientes_idClientes`,
    DROP COLUMN `descripcion`,
    DROP COLUMN `fecha`,
    DROP COLUMN `motor`,
    DROP COLUMN `tipo`,
    ADD COLUMN `canceladoPor` VARCHAR(191) NOT NULL,
    ADD COLUMN `fechaHoraCancelacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `motivo` VARCHAR(191) NOT NULL,
    ADD COLUMN `servicioId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `chat` DROP COLUMN `clientes_idClientes`,
    DROP COLUMN `conductores_idConductores`,
    DROP COLUMN `creado`,
    DROP COLUMN `img_mensaje`,
    DROP COLUMN `mensaje`,
    DROP COLUMN `servicio_idServicio`,
    ADD COLUMN `contenido` VARCHAR(191) NOT NULL,
    ADD COLUMN `emergenciaId` INTEGER NULL,
    ADD COLUMN `remitente` VARCHAR(191) NOT NULL,
    ADD COLUMN `servicioId` INTEGER NULL,
    ADD COLUMN `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `clientes` DROP COLUMN `Apellidos`,
    DROP COLUMN `Cedula`,
    DROP COLUMN `Contrasenia`,
    DROP COLUMN `Email`,
    DROP COLUMN `FotoPerfil`,
    DROP COLUMN `Nombres`,
    DROP COLUMN `Telefono`,
    DROP COLUMN `createdAt`,
    DROP COLUMN `updatedAt`,
    ADD COLUMN `apellidos` VARCHAR(191) NOT NULL,
    ADD COLUMN `correo` VARCHAR(191) NULL,
    ADD COLUMN `fechaRegistro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `nombres` VARCHAR(191) NOT NULL,
    ADD COLUMN `telefono` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `conductores` DROP COLUMN `Apellidos`,
    DROP COLUMN `Contrasenia`,
    DROP COLUMN `Documentacion`,
    DROP COLUMN `Email`,
    DROP COLUMN `Estado`,
    DROP COLUMN `FotoConductor`,
    DROP COLUMN `Login`,
    DROP COLUMN `Nombres`,
    DROP COLUMN `Telefono`,
    DROP COLUMN `clientes_idClientes`,
    DROP COLUMN `createdAt`,
    DROP COLUMN `updatedAt`,
    ADD COLUMN `apellidos` VARCHAR(191) NOT NULL,
    ADD COLUMN `estado` VARCHAR(191) NOT NULL DEFAULT 'Disponible',
    ADD COLUMN `fechaContratacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `licencia` VARCHAR(191) NOT NULL,
    ADD COLUMN `nombres` VARCHAR(191) NOT NULL,
    ADD COLUMN `telefono` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `emergencias` DROP PRIMARY KEY,
    DROP COLUMN `clientes_idClientes`,
    DROP COLUMN `conductores_idConductores`,
    DROP COLUMN `fecha_cierre`,
    DROP COLUMN `fecha_inicio`,
    DROP COLUMN `id`,
    DROP COLUMN `nivel_riesgo`,
    DROP COLUMN `servicio_idServicio`,
    DROP COLUMN `tipo`,
    ADD COLUMN `fechaHoraReporte` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `idEmergencia` INTEGER NOT NULL AUTO_INCREMENT,
    MODIFY `descripcion` VARCHAR(191) NULL,
    MODIFY `estado` VARCHAR(191) NOT NULL DEFAULT 'Reportada',
    ADD PRIMARY KEY (`idEmergencia`);

-- AlterTable
ALTER TABLE `pagos` DROP PRIMARY KEY,
    DROP COLUMN `clientes_idClientes`,
    DROP COLUMN `estado`,
    DROP COLUMN `fecha`,
    DROP COLUMN `idPagos`,
    DROP COLUMN `metodo`,
    DROP COLUMN `numero_transaccion`,
    DROP COLUMN `servicio_idServicio`,
    ADD COLUMN `estadoPago` VARCHAR(191) NOT NULL DEFAULT 'Pendiente',
    ADD COLUMN `fechaPago` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `idPago` INTEGER NOT NULL AUTO_INCREMENT,
    ADD COLUMN `metodoPago` VARCHAR(191) NOT NULL,
    ADD COLUMN `servicioId` INTEGER NOT NULL,
    MODIFY `monto` DOUBLE NOT NULL,
    ADD PRIMARY KEY (`idPago`);

-- AlterTable
ALTER TABLE `servicio` DROP COLUMN `Comentario`,
    DROP COLUMN `CostoBase`,
    DROP COLUMN `Destino`,
    DROP COLUMN `Distancia`,
    DROP COLUMN `Fecha`,
    DROP COLUMN `Origen`,
    DROP COLUMN `Requerimiento`,
    DROP COLUMN `clientes_idClientes`,
    DROP COLUMN `conductores_idConductores`,
    DROP COLUMN `vehiculo_idVehiculo`,
    ADD COLUMN `clienteId` INTEGER NOT NULL,
    ADD COLUMN `conductorId` INTEGER NOT NULL,
    ADD COLUMN `costoTotal` DOUBLE NULL,
    ADD COLUMN `estado` VARCHAR(191) NOT NULL DEFAULT 'Pendiente',
    ADD COLUMN `fechaHoraFin` DATETIME(3) NULL,
    ADD COLUMN `fechaHoraSolicitud` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `tipoServicioId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `vehiculo` DROP COLUMN `Color`,
    DROP COLUMN `Marca`,
    DROP COLUMN `Modelo`,
    DROP COLUMN `Placa`,
    DROP COLUMN `Tipo`,
    DROP COLUMN `conductores_idConductores`,
    DROP COLUMN `createdAt`,
    ADD COLUMN `anio` INTEGER NOT NULL,
    ADD COLUMN `conductorId` INTEGER NOT NULL,
    ADD COLUMN `modelo` VARCHAR(191) NOT NULL,
    ADD COLUMN `placa` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `alertas_vehiculo`;

-- DropTable
DROP TABLE `bitacora_soporte`;

-- DropTable
DROP TABLE `clientes_has_calificacion`;

-- DropTable
DROP TABLE `conductores_has_calificacion`;

-- DropTable
DROP TABLE `configuracion_seguridad`;

-- DropTable
DROP TABLE `contactos_emergencia`;

-- DropTable
DROP TABLE `deteccion_ia`;

-- DropTable
DROP TABLE `eventos_sistema`;

-- DropTable
DROP TABLE `historial_llamadas`;

-- DropTable
DROP TABLE `notificaciones_autoridades`;

-- DropTable
DROP TABLE `palabras_clave`;

-- DropTable
DROP TABLE `roles_usuarios`;

-- DropTable
DROP TABLE `soporte_emergencia`;

-- DropTable
DROP TABLE `tipos_servicio`;

-- DropTable
DROP TABLE `ubicacion_emergencia`;

-- DropTable
DROP TABLE `usuarios_sistema`;

-- CreateTable
CREATE TABLE `UsuariosSistema` (
    `idUsuariosSistema` INTEGER NOT NULL AUTO_INCREMENT,
    `nombreUsuario` VARCHAR(191) NOT NULL,
    `contrasenaHash` VARCHAR(191) NOT NULL,
    `correo` VARCHAR(191) NOT NULL,
    `nombres` VARCHAR(191) NOT NULL,
    `apellidos` VARCHAR(191) NOT NULL,
    `rolId` INTEGER NOT NULL,
    `estado` VARCHAR(191) NOT NULL DEFAULT 'Activo',
    `fechaRegistro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `UsuariosSistema_nombreUsuario_key`(`nombreUsuario`),
    UNIQUE INDEX `UsuariosSistema_correo_key`(`correo`),
    PRIMARY KEY (`idUsuariosSistema`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Roles` (
    `idRoles` INTEGER NOT NULL AUTO_INCREMENT,
    `nombreRol` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NULL,

    UNIQUE INDEX `Roles_nombreRol_key`(`nombreRol`),
    PRIMARY KEY (`idRoles`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ConfiguracionSeguridad` (
    `idConfiguracion` INTEGER NOT NULL AUTO_INCREMENT,
    `usuarioId` INTEGER NOT NULL,
    `autenticacionDosFactor` BOOLEAN NOT NULL DEFAULT false,
    `ultimaActualizacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `ConfiguracionSeguridad_usuarioId_key`(`usuarioId`),
    PRIMARY KEY (`idConfiguracion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EventosSistema` (
    `idEvento` INTEGER NOT NULL AUTO_INCREMENT,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `tipoEvento` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `entidadAfectada` VARCHAR(191) NULL,
    `idEntidadAfectada` INTEGER NULL,
    `usuarioSistemaId` INTEGER NULL,

    PRIMARY KEY (`idEvento`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AlertasVehiculo` (
    `idAlerta` INTEGER NOT NULL AUTO_INCREMENT,
    `vehiculoId` INTEGER NOT NULL,
    `usuarioSistemaId` INTEGER NULL,
    `tipoAlerta` VARCHAR(191) NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `estado` VARCHAR(191) NOT NULL DEFAULT 'Nueva',

    PRIMARY KEY (`idAlerta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TiposServicio` (
    `idTipoServicio` INTEGER NOT NULL AUTO_INCREMENT,
    `nombreTipo` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NULL,

    UNIQUE INDEX `TiposServicio_nombreTipo_key`(`nombreTipo`),
    PRIMARY KEY (`idTipoServicio`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UbicacionEmergencia` (
    `idUbicacion` INTEGER NOT NULL AUTO_INCREMENT,
    `emergenciaId` INTEGER NOT NULL,
    `latitud` DOUBLE NOT NULL,
    `longitud` DOUBLE NOT NULL,
    `direccion` VARCHAR(191) NULL,

    UNIQUE INDEX `UbicacionEmergencia_emergenciaId_key`(`emergenciaId`),
    PRIMARY KEY (`idUbicacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactosEmergencia` (
    `idContacto` INTEGER NOT NULL AUTO_INCREMENT,
    `clienteId` INTEGER NOT NULL,
    `emergenciaId` INTEGER NOT NULL,
    `nombreContacto` VARCHAR(191) NOT NULL,
    `telefonoContacto` VARCHAR(191) NOT NULL,
    `notificado` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`idContacto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `NotificacionesAutoridades` (
    `idNotificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `emergenciaId` INTEGER NOT NULL,
    `autoridadNotificada` VARCHAR(191) NOT NULL,
    `fechaHoraNotificacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `metodoNotificacion` VARCHAR(191) NOT NULL,
    `estadoRespuesta` VARCHAR(191) NULL,

    PRIMARY KEY (`idNotificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SoporteEmergencia` (
    `idSoporte` INTEGER NOT NULL AUTO_INCREMENT,
    `emergenciaId` INTEGER NOT NULL,
    `horaInicio` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `horaFin` DATETIME(3) NULL,
    `estadoSoporte` VARCHAR(191) NOT NULL DEFAULT 'Activo',
    `responsable` VARCHAR(191) NULL,

    UNIQUE INDEX `SoporteEmergencia_emergenciaId_key`(`emergenciaId`),
    PRIMARY KEY (`idSoporte`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BitacoraSoporte` (
    `idBitacora` INTEGER NOT NULL AUTO_INCREMENT,
    `soporteEmergenciaId` INTEGER NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `accion` VARCHAR(191) NOT NULL,
    `detalles` VARCHAR(191) NULL,

    PRIMARY KEY (`idBitacora`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PalabrasClave` (
    `idPalabra` INTEGER NOT NULL AUTO_INCREMENT,
    `palabra` VARCHAR(191) NOT NULL,
    `categoria` VARCHAR(191) NULL,

    UNIQUE INDEX `PalabrasClave_palabra_key`(`palabra`),
    PRIMARY KEY (`idPalabra`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DeteccionIA` (
    `idDeteccion` INTEGER NOT NULL AUTO_INCREMENT,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fuente` VARCHAR(191) NOT NULL,
    `textoAnalizado` VARCHAR(191) NOT NULL,
    `resultado` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`idDeteccion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HistorialLlamadas` (
    `idLlamada` INTEGER NOT NULL AUTO_INCREMENT,
    `fechaHora` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `tipoLlamada` VARCHAR(191) NOT NULL,
    `duracion` INTEGER NOT NULL DEFAULT 0,
    `origen` VARCHAR(191) NULL,
    `destino` VARCHAR(191) NULL,
    `grabacionUrl` VARCHAR(191) NULL,
    `servicioId` INTEGER NULL,
    `emergenciaId` INTEGER NULL,

    INDEX `HistorialLlamadas_servicioId_idx`(`servicioId`),
    INDEX `HistorialLlamadas_emergenciaId_idx`(`emergenciaId`),
    PRIMARY KEY (`idLlamada`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ClientesHasCalificacion` (
    `idClientesHasCalificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `clienteId` INTEGER NOT NULL,
    `calificacionId` INTEGER NOT NULL,

    UNIQUE INDEX `ClientesHasCalificacion_calificacionId_key`(`calificacionId`),
    UNIQUE INDEX `ClientesHasCalificacion_clienteId_calificacionId_key`(`clienteId`, `calificacionId`),
    PRIMARY KEY (`idClientesHasCalificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ConductoresHasCalificacion` (
    `idConductoresHasCalificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `conductorId` INTEGER NOT NULL,
    `calificacionId` INTEGER NOT NULL,

    UNIQUE INDEX `ConductoresHasCalificacion_calificacionId_key`(`calificacionId`),
    UNIQUE INDEX `ConductoresHasCalificacion_conductorId_calificacionId_key`(`conductorId`, `calificacionId`),
    PRIMARY KEY (`idConductoresHasCalificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Cancelacion_servicioId_key` ON `Cancelacion`(`servicioId`);

-- CreateIndex
CREATE INDEX `Chat_servicioId_idx` ON `Chat`(`servicioId`);

-- CreateIndex
CREATE INDEX `Chat_emergenciaId_idx` ON `Chat`(`emergenciaId`);

-- CreateIndex
CREATE UNIQUE INDEX `Clientes_telefono_key` ON `Clientes`(`telefono`);

-- CreateIndex
CREATE UNIQUE INDEX `Clientes_correo_key` ON `Clientes`(`correo`);

-- CreateIndex
CREATE UNIQUE INDEX `Conductores_licencia_key` ON `Conductores`(`licencia`);

-- CreateIndex
CREATE UNIQUE INDEX `Conductores_telefono_key` ON `Conductores`(`telefono`);

-- CreateIndex
CREATE UNIQUE INDEX `Vehiculo_placa_key` ON `Vehiculo`(`placa`);

-- CreateIndex
CREATE UNIQUE INDEX `Vehiculo_conductorId_key` ON `Vehiculo`(`conductorId`);

-- AddForeignKey
ALTER TABLE `UsuariosSistema` ADD CONSTRAINT `UsuariosSistema_rolId_fkey` FOREIGN KEY (`rolId`) REFERENCES `Roles`(`idRoles`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ConfiguracionSeguridad` ADD CONSTRAINT `ConfiguracionSeguridad_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `UsuariosSistema`(`idUsuariosSistema`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventosSistema` ADD CONSTRAINT `EventosSistema_usuarioSistemaId_fkey` FOREIGN KEY (`usuarioSistemaId`) REFERENCES `UsuariosSistema`(`idUsuariosSistema`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Vehiculo` ADD CONSTRAINT `Vehiculo_conductorId_fkey` FOREIGN KEY (`conductorId`) REFERENCES `Conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AlertasVehiculo` ADD CONSTRAINT `AlertasVehiculo_vehiculoId_fkey` FOREIGN KEY (`vehiculoId`) REFERENCES `Vehiculo`(`idVehiculo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AlertasVehiculo` ADD CONSTRAINT `AlertasVehiculo_usuarioSistemaId_fkey` FOREIGN KEY (`usuarioSistemaId`) REFERENCES `UsuariosSistema`(`idUsuariosSistema`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Servicio` ADD CONSTRAINT `Servicio_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Servicio` ADD CONSTRAINT `Servicio_conductorId_fkey` FOREIGN KEY (`conductorId`) REFERENCES `Conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Servicio` ADD CONSTRAINT `Servicio_tipoServicioId_fkey` FOREIGN KEY (`tipoServicioId`) REFERENCES `TiposServicio`(`idTipoServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Cancelacion` ADD CONSTRAINT `Cancelacion_servicioId_fkey` FOREIGN KEY (`servicioId`) REFERENCES `Servicio`(`idServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pagos` ADD CONSTRAINT `Pagos_servicioId_fkey` FOREIGN KEY (`servicioId`) REFERENCES `Servicio`(`idServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UbicacionEmergencia` ADD CONSTRAINT `UbicacionEmergencia_emergenciaId_fkey` FOREIGN KEY (`emergenciaId`) REFERENCES `Emergencias`(`idEmergencia`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactosEmergencia` ADD CONSTRAINT `ContactosEmergencia_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactosEmergencia` ADD CONSTRAINT `ContactosEmergencia_emergenciaId_fkey` FOREIGN KEY (`emergenciaId`) REFERENCES `Emergencias`(`idEmergencia`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `NotificacionesAutoridades` ADD CONSTRAINT `NotificacionesAutoridades_emergenciaId_fkey` FOREIGN KEY (`emergenciaId`) REFERENCES `Emergencias`(`idEmergencia`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SoporteEmergencia` ADD CONSTRAINT `SoporteEmergencia_emergenciaId_fkey` FOREIGN KEY (`emergenciaId`) REFERENCES `Emergencias`(`idEmergencia`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BitacoraSoporte` ADD CONSTRAINT `BitacoraSoporte_soporteEmergenciaId_fkey` FOREIGN KEY (`soporteEmergenciaId`) REFERENCES `SoporteEmergencia`(`idSoporte`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialLlamadas` ADD CONSTRAINT `HistorialLlamadas_servicioId_fkey` FOREIGN KEY (`servicioId`) REFERENCES `Servicio`(`idServicio`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialLlamadas` ADD CONSTRAINT `HistorialLlamadas_emergenciaId_fkey` FOREIGN KEY (`emergenciaId`) REFERENCES `Emergencias`(`idEmergencia`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Chat` ADD CONSTRAINT `Chat_servicioId_fkey` FOREIGN KEY (`servicioId`) REFERENCES `Servicio`(`idServicio`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Chat` ADD CONSTRAINT `Chat_emergenciaId_fkey` FOREIGN KEY (`emergenciaId`) REFERENCES `Emergencias`(`idEmergencia`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ClientesHasCalificacion` ADD CONSTRAINT `ClientesHasCalificacion_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ClientesHasCalificacion` ADD CONSTRAINT `ClientesHasCalificacion_calificacionId_fkey` FOREIGN KEY (`calificacionId`) REFERENCES `Calificacion`(`idCalificacion`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ConductoresHasCalificacion` ADD CONSTRAINT `ConductoresHasCalificacion_conductorId_fkey` FOREIGN KEY (`conductorId`) REFERENCES `Conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ConductoresHasCalificacion` ADD CONSTRAINT `ConductoresHasCalificacion_calificacionId_fkey` FOREIGN KEY (`calificacionId`) REFERENCES `Calificacion`(`idCalificacion`) ON DELETE CASCADE ON UPDATE CASCADE;
