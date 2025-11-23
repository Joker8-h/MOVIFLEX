const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ConfiguracionSeguridadService = {
    async getConfiguracion(idConfiguracion) {
        try {
            const configuracion = await prisma.configuracionSeguridad.findUnique({
                where: { idConfiguracion: parseInt(idConfiguracion) },
                include: {
                    cliente: { select: { idClientes: true, nombres: true, apellidos: true } }
                }
            });
            return configuracion;
        } catch (error) {
            throw new Error(`Error al obtener la configuración de seguridad: ${error.message}`);
        }
    },

    async getConfiguraciones() {
        try {
            const configuraciones = await prisma.configuracionSeguridad.findMany({
                include: { cliente: { select: { idClientes: true, nombres: true } } }
            });
            return configuraciones;
        } catch (error) {
            throw new Error(`Error al obtener las configuraciones de seguridad: ${error.message}`);
        }
    },

    async createConfiguracion(data) {
        try {
            // Relación 1:1 obligatoria con Cliente
            if (!data.clienteId) {
                throw new Error('Debe proporcionar el ID del cliente (clienteId) para asignar la configuración.');
            }

            const nuevaConfiguracion = await prisma.configuracionSeguridad.create({
                data: {
                    alertaPanicoActivada: data.alertaPanicoActivada,
                    verificacionBiometrica: data.verificacionBiometrica,
                    sesionesActivas: data.sesionesActivas,
                    ultimoAcceso: data.ultimoAcceso ? new Date(data.ultimoAcceso) : new Date(),
                    // Conexión 1:1. Prisma verifica la unicidad del clienteId.
                    cliente: { connect: { idClientes: data.clienteId } },
                },
                include: { cliente: true }
            });
            return nuevaConfiguracion;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('El cliente ya tiene una configuración de seguridad asignada.');
            }
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El cliente asociado no existe.');
            }
            throw new Error(`Error al crear la configuración de seguridad: ${error.message}`);
        }
    },

    async updateConfiguracion(idConfiguracion, data) {
        try {
          
            const { clienteId, ...updateData } = data; 
            
            const configuracionActualizada = await prisma.configuracionSeguridad.update({
                where: { idConfiguracion: parseInt(idConfiguracion) },
                data: updateData,
                include: { cliente: true }
            });
            return configuracionActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Configuración de seguridad no encontrada.');
            }
            throw new Error(`Error al actualizar la configuración de seguridad: ${error.message}`);
        }
    },

    async deleteConfiguracion(idConfiguracion) {
        try {
            const configuracionEliminada = await prisma.configuracionSeguridad.delete({
                where: { idConfiguracion: parseInt(idConfiguracion) },
            });
            return configuracionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Configuración de seguridad no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la configuración de seguridad: ${error.message}`);
        }
    }
};

module.exports = ConfiguracionSeguridadService;