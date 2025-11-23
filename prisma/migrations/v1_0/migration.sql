-- CreateTable
CREATE TABLE `clientes` (
    `idClientes` INTEGER NOT NULL AUTO_INCREMENT,
    `Nombres` TINYTEXT NOT NULL,
    `Apellidos` TINYTEXT NOT NULL,
    `Email` VARCHAR(255) NOT NULL,
    `Telefono` VARCHAR(15) NOT NULL,
    `Cedula` VARCHAR(20) NOT NULL,
    `FotoPerfil` TEXT NULL,
    `Contrasenia` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `clientes_Email_key`(`Email`),
    INDEX `clientes_Email_idx`(`Email`),
    INDEX `clientes_Telefono_idx`(`Telefono`),
    PRIMARY KEY (`idClientes`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `conductores` (
    `idConductores` INTEGER NOT NULL AUTO_INCREMENT,
    `Nombres` TINYTEXT NOT NULL,
    `Apellidos` TINYTEXT NOT NULL,
    `Email` VARCHAR(255) NOT NULL,
    `Telefono` VARCHAR(15) NOT NULL,
    `Documentacion` TEXT NULL,
    `Contrasenia` TEXT NOT NULL,
    `FotoConductor` TEXT NULL,
    `Estado` ENUM('Activo', 'Inactivo') NOT NULL DEFAULT 'Activo',
    `Login` VARCHAR(45) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NULL,

    UNIQUE INDEX `conductores_Email_key`(`Email`),
    INDEX `conductores_Email_idx`(`Email`),
    PRIMARY KEY (`idConductores`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios_sistema` (
    `idUsuario` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `contrasenia` TEXT NOT NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `roles_usuarios_idRol` INTEGER NOT NULL,

    PRIMARY KEY (`idUsuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `roles_usuarios` (
    `idRol` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `descripcion` VARCHAR(255) NULL,
    `clientes_idClientes` INTEGER NULL,
    `conductores_idConductores` INTEGER NULL,

    PRIMARY KEY (`idRol`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vehiculo` (
    `idVehiculo` INTEGER NOT NULL AUTO_INCREMENT,
    `Modelo` VARCHAR(50) NOT NULL,
    `Marca` VARCHAR(50) NOT NULL,
    `Color` VARCHAR(30) NULL,
    `Tipo` VARCHAR(50) NULL,
    `Placa` VARCHAR(20) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `conductores_idConductores` INTEGER NOT NULL,

    UNIQUE INDEX `vehiculo_Placa_key`(`Placa`),
    INDEX `vehiculo_Placa_idx`(`Placa`),
    PRIMARY KEY (`idVehiculo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `alertas_vehiculo` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo_alerta` ENUM('Velocidad', 'Combustible', 'Impacto', 'Mantenimiento') NOT NULL DEFAULT 'Combustible',
    `valor` VARCHAR(100) NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `vehiculo_idVehiculo` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servicio` (
    `idServicio` INTEGER NOT NULL AUTO_INCREMENT,
    `Origen` TEXT NOT NULL,
    `Destino` TEXT NOT NULL,
    `Distancia` DECIMAL(8, 2) NOT NULL,
    `CostoBase` DECIMAL(10, 2) NOT NULL,
    `Requerimiento` TEXT NOT NULL,
    `Comentario` TEXT NULL,
    `Fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NOT NULL,
    `conductores_idConductores` INTEGER NOT NULL,
    `vehiculo_idVehiculo` INTEGER NOT NULL,

    PRIMARY KEY (`idServicio`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tipos_servicio` (
    `idTipo` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `descripcion` VARCHAR(255) NULL,
    `servicio_idServicio` INTEGER NOT NULL,

    PRIMARY KEY (`idTipo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cancelacion` (
    `idCancelacion` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo` VARCHAR(45) NOT NULL,
    `descripcion` LONGTEXT NULL,
    `motor` VARCHAR(45) NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NULL,

    PRIMARY KEY (`idCancelacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pagos` (
    `idPagos` INTEGER NOT NULL AUTO_INCREMENT,
    `monto` DECIMAL(10, 2) NOT NULL,
    `metodo` VARCHAR(45) NOT NULL,
    `estado` VARCHAR(45) NOT NULL,
    `numero_transaccion` VARCHAR(50) NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NOT NULL,
    `servicio_idServicio` INTEGER NOT NULL,

    PRIMARY KEY (`idPagos`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `emergencias` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo` ENUM('Boton_Panico', 'Deteccion_IA', 'Llamada_Soporte') NOT NULL,
    `descripcion` TEXT NULL,
    `nivel_riesgo` ENUM('Bajo', 'Medio', 'Alto', 'Critico') NOT NULL,
    `estado` ENUM('Activa', 'En_proceso', 'Cerrada') NOT NULL DEFAULT 'Activa',
    `fecha_inicio` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fecha_cierre` DATETIME(3) NULL,
    `clientes_idClientes` INTEGER NULL,
    `servicio_idServicio` INTEGER NULL,
    `conductores_idConductores` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `configuracion_seguridad` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `modo_escucha` BOOLEAN NOT NULL DEFAULT false,
    `nivel_sensibilidad` DECIMAL(4, 2) NULL,
    `notificar_contactos` BOOLEAN NOT NULL DEFAULT true,
    `clientes_idClientes` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `palabras_clave` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `palabra` VARCHAR(50) NOT NULL,
    `activa` BOOLEAN NOT NULL DEFAULT true,
    `fecha_registro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `deteccion_ia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo_analisis` ENUM('Voz', 'Texto', 'Ruta', 'Sensor') NOT NULL,
    `resultado` VARCHAR(255) NOT NULL,
    `confianza` DECIMAL(5, 2) NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `emergencias_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ubicacion_emergencia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `latitud` DECIMAL(10, 7) NOT NULL,
    `longitud` DECIMAL(10, 7) NOT NULL,
    `velocidad` DECIMAL(6, 2) NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `emergencias_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contactos_emergencia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `telefono` VARCHAR(20) NOT NULL,
    `relacion` VARCHAR(50) NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `emergencias_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `notificaciones_autoridades` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `entidad` ENUM('Policia', 'Ambulancia', 'Bomberos', 'Transito') NOT NULL,
    `estado` ENUM('Enviada', 'Confirmada', 'Atendida') NOT NULL DEFAULT 'Enviada',
    `fecha_envio` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `emergencias_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `soporte_emergencia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo_contacto` ENUM('Llamada', 'Chat', 'Video', 'Automatico') NOT NULL,
    `mensaje` TEXT NULL,
    `atendido_por` VARCHAR(100) NULL,
    `fecha_contacto` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `emergencias_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bitacora_soporte` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `accion` VARCHAR(255) NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `observacion` TEXT NULL,
    `soporte_emergencia_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `historial_llamadas` (
    `idLlamada` INTEGER NOT NULL AUTO_INCREMENT,
    `duracion` INTEGER NOT NULL,
    `tipo` ENUM('Soporte', 'Emergencia', 'General') NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NULL,
    `servicio_idServicio` INTEGER NULL,
    `conductores_idConductores` INTEGER NULL,

    PRIMARY KEY (`idLlamada`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chat` (
    `idChat` INTEGER NOT NULL AUTO_INCREMENT,
    `mensaje` VARCHAR(500) NULL,
    `img_mensaje` TEXT NULL,
    `creado` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `clientes_idClientes` INTEGER NOT NULL,
    `servicio_idServicio` INTEGER NOT NULL,
    `conductores_idConductores` INTEGER NOT NULL,

    PRIMARY KEY (`idChat`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `calificacion` (
    `idCalificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `puntuacion` INTEGER NOT NULL,
    `comentario` VARCHAR(500) NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `servicio_idServicio` INTEGER NOT NULL,

    PRIMARY KEY (`idCalificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clientes_has_calificacion` (
    `calificacionId` INTEGER NOT NULL,
    `clienteId` INTEGER NOT NULL,

    PRIMARY KEY (`calificacionId`, `clienteId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `conductores_has_calificacion` (
    `calificacionId` INTEGER NOT NULL,
    `conductorId` INTEGER NOT NULL,

    PRIMARY KEY (`conductorId`, `calificacionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `eventos_sistema` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo_evento` VARCHAR(100) NOT NULL,
    `descripcion` TEXT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `usuarios_sistema_idUsuario` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `conductores` ADD CONSTRAINT `conductores_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuarios_sistema` ADD CONSTRAINT `usuarios_sistema_roles_usuarios_idRol_fkey` FOREIGN KEY (`roles_usuarios_idRol`) REFERENCES `roles_usuarios`(`idRol`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `roles_usuarios` ADD CONSTRAINT `roles_usuarios_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `roles_usuarios` ADD CONSTRAINT `roles_usuarios_conductores_idConductores_fkey` FOREIGN KEY (`conductores_idConductores`) REFERENCES `conductores`(`idConductores`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vehiculo` ADD CONSTRAINT `vehiculo_conductores_idConductores_fkey` FOREIGN KEY (`conductores_idConductores`) REFERENCES `conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `alertas_vehiculo` ADD CONSTRAINT `alertas_vehiculo_vehiculo_idVehiculo_fkey` FOREIGN KEY (`vehiculo_idVehiculo`) REFERENCES `vehiculo`(`idVehiculo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servicio` ADD CONSTRAINT `servicio_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servicio` ADD CONSTRAINT `servicio_conductores_idConductores_fkey` FOREIGN KEY (`conductores_idConductores`) REFERENCES `conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servicio` ADD CONSTRAINT `servicio_vehiculo_idVehiculo_fkey` FOREIGN KEY (`vehiculo_idVehiculo`) REFERENCES `vehiculo`(`idVehiculo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tipos_servicio` ADD CONSTRAINT `tipos_servicio_servicio_idServicio_fkey` FOREIGN KEY (`servicio_idServicio`) REFERENCES `servicio`(`idServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cancelacion` ADD CONSTRAINT `cancelacion_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagos` ADD CONSTRAINT `pagos_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagos` ADD CONSTRAINT `pagos_servicio_idServicio_fkey` FOREIGN KEY (`servicio_idServicio`) REFERENCES `servicio`(`idServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `emergencias` ADD CONSTRAINT `emergencias_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `emergencias` ADD CONSTRAINT `emergencias_servicio_idServicio_fkey` FOREIGN KEY (`servicio_idServicio`) REFERENCES `servicio`(`idServicio`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `emergencias` ADD CONSTRAINT `emergencias_conductores_idConductores_fkey` FOREIGN KEY (`conductores_idConductores`) REFERENCES `conductores`(`idConductores`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `configuracion_seguridad` ADD CONSTRAINT `configuracion_seguridad_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `palabras_clave` ADD CONSTRAINT `palabras_clave_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `deteccion_ia` ADD CONSTRAINT `deteccion_ia_emergencias_id_fkey` FOREIGN KEY (`emergencias_id`) REFERENCES `emergencias`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ubicacion_emergencia` ADD CONSTRAINT `ubicacion_emergencia_emergencias_id_fkey` FOREIGN KEY (`emergencias_id`) REFERENCES `emergencias`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contactos_emergencia` ADD CONSTRAINT `contactos_emergencia_emergencias_id_fkey` FOREIGN KEY (`emergencias_id`) REFERENCES `emergencias`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `notificaciones_autoridades` ADD CONSTRAINT `notificaciones_autoridades_emergencias_id_fkey` FOREIGN KEY (`emergencias_id`) REFERENCES `emergencias`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `soporte_emergencia` ADD CONSTRAINT `soporte_emergencia_emergencias_id_fkey` FOREIGN KEY (`emergencias_id`) REFERENCES `emergencias`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bitacora_soporte` ADD CONSTRAINT `bitacora_soporte_soporte_emergencia_id_fkey` FOREIGN KEY (`soporte_emergencia_id`) REFERENCES `soporte_emergencia`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `historial_llamadas` ADD CONSTRAINT `historial_llamadas_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `historial_llamadas` ADD CONSTRAINT `historial_llamadas_servicio_idServicio_fkey` FOREIGN KEY (`servicio_idServicio`) REFERENCES `servicio`(`idServicio`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `historial_llamadas` ADD CONSTRAINT `historial_llamadas_conductores_idConductores_fkey` FOREIGN KEY (`conductores_idConductores`) REFERENCES `conductores`(`idConductores`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat` ADD CONSTRAINT `chat_clientes_idClientes_fkey` FOREIGN KEY (`clientes_idClientes`) REFERENCES `clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat` ADD CONSTRAINT `chat_servicio_idServicio_fkey` FOREIGN KEY (`servicio_idServicio`) REFERENCES `servicio`(`idServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat` ADD CONSTRAINT `chat_conductores_idConductores_fkey` FOREIGN KEY (`conductores_idConductores`) REFERENCES `conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `calificacion` ADD CONSTRAINT `calificacion_servicio_idServicio_fkey` FOREIGN KEY (`servicio_idServicio`) REFERENCES `servicio`(`idServicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `clientes_has_calificacion` ADD CONSTRAINT `clientes_has_calificacion_calificacionId_fkey` FOREIGN KEY (`calificacionId`) REFERENCES `calificacion`(`idCalificacion`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `clientes_has_calificacion` ADD CONSTRAINT `clientes_has_calificacion_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`idClientes`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `conductores_has_calificacion` ADD CONSTRAINT `conductores_has_calificacion_calificacionId_fkey` FOREIGN KEY (`calificacionId`) REFERENCES `calificacion`(`idCalificacion`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `conductores_has_calificacion` ADD CONSTRAINT `conductores_has_calificacion_conductorId_fkey` FOREIGN KEY (`conductorId`) REFERENCES `conductores`(`idConductores`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `eventos_sistema` ADD CONSTRAINT `eventos_sistema_usuarios_sistema_idUsuario_fkey` FOREIGN KEY (`usuarios_sistema_idUsuario`) REFERENCES `usuarios_sistema`(`idUsuario`) ON DELETE RESTRICT ON UPDATE CASCADE;
