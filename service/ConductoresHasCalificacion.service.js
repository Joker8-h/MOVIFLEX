const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ConductoresHasCalificacionService = {
    async getAsociacion(id) {
        try {
            const asociacion = await prisma.conductoresHasCalificacion.findUnique({
                where: { idConductoresHasCalificacion: parseInt(id) },
                include: {
                    conductor: { select: { idConductores: true, nombres: true, apellidos: true } },
                    calificacion: { select: { idCalificacion: true, valor: true, comentario: true } },
                }
            });
            return asociacion;
        } catch (error) {
            throw new Error(`Error al obtener la asociación Conductor-Calificación: ${error.message}`);
        }
    },

    async getAsociaciones() {
        try {
            const asociaciones = await prisma.conductoresHasCalificacion.findMany({
                 include: { 
                    conductor: { select: { idConductores: true, nombres: true } },
                    calificacion: { select: { idCalificacion: true, valor: true } },
                 }
            });
            return asociaciones;
        } catch (error) {
            throw new Error(`Error al obtener todas las asociaciones Conductor-Calificación: ${error.message}`);
        }
    },

    async createAsociacion(data) {
        try {
            // Relaciones obligatorias con Conductor y Calificacion
            if (!data.conductorId || !data.calificacionId) {
                throw new Error('Debe proporcionar el ID del conductor (conductorId) y el ID de la calificación (calificacionId).');
            }
            
           

            const nuevaAsociacion = await prisma.conductoresHasCalificacion.create({
                data: {
                    conductor: { connect: { idConductores: data.conductorId } },
                    calificacion: { connect: { idCalificacion: data.calificacionId } },
                },
                include: { conductor: true, calificacion: true }
            });
            return nuevaAsociacion;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El ID de Conductor o Calificación proporcionado no existe.');
            }
            if (error.code === 'P2002') {
                
                 throw new Error('La calificación ya ha sido asociada a un conductor. Una calificación es un evento único.');
            }
            throw new Error(`Error al crear la asociación Conductor-Calificación: ${error.message}`);
        }
    },

    async deleteAsociacion(id) {
        try {
            const asociacionEliminada = await prisma.conductoresHasCalificacion.delete({
                where: { idConductoresHasCalificacion: parseInt(id) },
            });
            return asociacionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Asociación Conductor-Calificación no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la asociación Conductor-Calificación: ${error.message}`);
        }
    }
};

module.exports = ConductoresHasCalificacionService;