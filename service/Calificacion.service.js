const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const CalificacionService = {
    async getCalificacion(idCalificacion) {
        try {
            const calificacion = await prisma.calificacion.findUnique({
                where: { idCalificacion: parseInt(idCalificacion) },
                // Incluimos las tablas de relación para ver el contexto completo
                include: {
                    clientesAsociados: { select: { cliente: { select: { idClientes: true, nombres: true } } } },
                    conductoresAsociados: { select: { conductor: { select: { idConductores: true, nombres: true } } } },
                }
            });
            return calificacion;
        } catch (error) {
            throw new Error(`Error al obtener la calificación: ${error.message}`);
        }
    },

    async getCalificaciones() {
        try {
            const calificaciones = await prisma.calificacion.findMany({
                 include: {
                    clientesAsociados: { select: { clienteId: true } },
                    conductoresAsociados: { select: { conductorId: true } },
                 }
            });
            return calificaciones;
        } catch (error) {
            throw new Error(`Error al obtener las calificaciones: ${error.message}`);
        }
    },

    async createCalificacion(data) {
        try {
            if (data.valor === undefined || data.valor === null) {
                throw new Error('Debe proporcionar el valor de la calificación (e.g., de 1 a 5).');
            }
            if (data.valor < 1 || data.valor > 5) {
                 throw new Error('El valor de la calificación debe estar entre 1 y 5.');
            }
            
            // NOTE: Las relaciones con Cliente y Conductor se establecerán en las tablas N:M (ClientesHasCalificacion y ConductoresHasCalificacion) 
            // que se implementarán en los siguientes pasos. Aquí solo creamos el registro de la calificación base.
            
            const nuevaCalificacion = await prisma.calificacion.create({
                data: {
                    valor: data.valor,
                    comentario: data.comentario,
                    fechaCreacion: data.fechaCreacion ? new Date(data.fechaCreacion) : new Date(),
                }
            });
            return nuevaCalificacion;
        } catch (error) {
            throw new Error(`Error al crear la calificación: ${error.message}`);
        }
    },

    async updateCalificacion(idCalificacion, data) {
        try {
            if (data.valor && (data.valor < 1 || data.valor > 5)) {
                 throw new Error('El valor de la calificación debe estar entre 1 y 5.');
            }
            
            const calificacionActualizada = await prisma.calificacion.update({
                where: { idCalificacion: parseInt(idCalificacion) },
                data: {
                    valor: data.valor,
                    comentario: data.comentario,
                    fechaCreacion: data.fechaCreacion ? new Date(data.fechaCreacion) : undefined,
                }
            });
            return calificacionActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Calificación no encontrada.');
            }
            throw new Error(`Error al actualizar la calificación: ${error.message}`);
        }
    },

    async deleteCalificacion(idCalificacion) {
        try {
            // NOTE: Debido a la restricción CASCADE en la base de datos (que se asume), 
            // al eliminar la calificación, se eliminarán automáticamente los registros asociados en 
            // ClientesHasCalificacion y ConductoresHasCalificacion.
            
            const calificacionEliminada = await prisma.calificacion.delete({
                where: { idCalificacion: parseInt(idCalificacion) },
            });
            return calificacionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Calificación no encontrada para eliminar.');
            }
            // Si no hay CASCADE, este error se dispararía.
            if (error.code === 'P2003') {
                throw new Error('No se puede eliminar la calificación porque tiene referencias de cliente/conductor asociadas. Por favor, elimine esas referencias primero.');
            }
            throw new Error(`Error al eliminar la calificación: ${error.message}`);
        }
    }
};

module.exports = CalificacionService;