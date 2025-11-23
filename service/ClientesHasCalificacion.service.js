const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ClientesHasCalificacionService = {
    async getAsociacion(id) {
        try {
            const asociacion = await prisma.clientesHasCalificacion.findUnique({
                where: { idClientesHasCalificacion: parseInt(id) },
                include: {
                    cliente: { select: { idClientes: true, nombres: true, apellidos: true } },
                    calificacion: { select: { idCalificacion: true, valor: true, comentario: true } },
                }
            });
            return asociacion;
        } catch (error) {
            throw new Error(`Error al obtener la asociación Cliente-Calificación: ${error.message}`);
        }
    },

    async getAsociaciones() {
        try {
            const asociaciones = await prisma.clientesHasCalificacion.findMany({
                 include: { 
                    cliente: { select: { idClientes: true, nombres: true } },
                    calificacion: { select: { idCalificacion: true, valor: true } },
                 }
            });
            return asociaciones;
        } catch (error) {
            throw new Error(`Error al obtener todas las asociaciones Cliente-Calificación: ${error.message}`);
        }
    },

    async createAsociacion(data) {
        try {
            // Relaciones obligatorias con Cliente y Calificacion
            if (!data.clienteId || !data.calificacionId) {
                throw new Error('Debe proporcionar el ID del cliente (clienteId) y el ID de la calificación (calificacionId).');
            }
            
            
            
            // Prisma generará P2002 (violación de unicidad) si la calificación ya está asociada.

            const nuevaAsociacion = await prisma.clientesHasCalificacion.create({
                data: {
                    cliente: { connect: { idClientes: data.clienteId } },
                    calificacion: { connect: { idCalificacion: data.calificacionId } },
                },
                include: { cliente: true, calificacion: true }
            });
            return nuevaAsociacion;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El ID de Cliente o Calificación proporcionado no existe.');
            }
            if (error.code === 'P2002') {
              
                 throw new Error('La calificación ya ha sido asociada a un cliente. Una calificación es un evento único.');
            }
            throw new Error(`Error al crear la asociación Cliente-Calificación: ${error.message}`);
        }
    },

    async deleteAsociacion(id) {
        try {
            const asociacionEliminada = await prisma.clientesHasCalificacion.delete({
                where: { idClientesHasCalificacion: parseInt(id) },
            });
            return asociacionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Asociación Cliente-Calificación no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la asociación Cliente-Calificación: ${error.message}`);
        }
    }
};

module.exports = ClientesHasCalificacionService;