const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const NotificacionesAutoridadesService = {
    async getNotificacion(idNotificacion) {
        try {
            const notificacion = await prisma.notificacionesAutoridades.findUnique({
                where: { idNotificacion: parseInt(idNotificacion) },
                include: {
                    emergencia: { select: { idEmergencia: true, descripcion: true, estado: true } }
                }
            });
            return notificacion;
        } catch (error) {
            throw new Error(`Error al obtener la notificación a autoridades: ${error.message}`);
        }
    },

    async getNotificaciones() {
        try {
            const notificaciones = await prisma.notificacionesAutoridades.findMany({
                include: { emergencia: { select: { idEmergencia: true } } }
            });
            return notificaciones;
        } catch (error) {
            throw new Error(`Error al obtener las notificaciones a autoridades: ${error.message}`);
        }
    },

    async createNotificacion(data) {
        try {
            // Relación N:1 obligatoria con Emergencias
            if (!data.emergenciaId) {
                throw new Error('Debe proporcionar el ID de la emergencia (emergenciaId) a la que se asocia la notificación.');
            }
            if (!data.autoridadNotificada || !data.metodoNotificacion) {
                 throw new Error('Debe proporcionar la autoridad notificada y el método de notificación.');
            }

            const nuevaNotificacion = await prisma.notificacionesAutoridades.create({
                data: {
                    autoridadNotificada: data.autoridadNotificada,
                    fechaHoraNotificacion: data.fechaHoraNotificacion ? new Date(data.fechaHoraNotificacion) : new Date(),
                    metodoNotificacion: data.metodoNotificacion,
                    estadoRespuesta: data.estadoRespuesta,
                    detallesAdicionales: data.detallesAdicionales,
                    // Conexión N:1
                    emergencia: { connect: { idEmergencia: data.emergenciaId } },
                },
                include: { emergencia: true }
            });
            return nuevaNotificacion;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: La emergencia asociada no existe.');
            }
            throw new Error(`Error al crear la notificación a autoridades: ${error.message}`);
        }
    },

    async updateNotificacion(idNotificacion, data) {
        try {
            const updatePayload = {
                autoridadNotificada: data.autoridadNotificada,
                fechaHoraNotificacion: data.fechaHoraNotificacion ? new Date(data.fechaHoraNotificacion) : undefined,
                metodoNotificacion: data.metodoNotificacion,
                estadoRespuesta: data.estadoRespuesta,
                detallesAdicionales: data.detallesAdicionales,
                // Permite cambiar la emergencia si se pasa un nuevo ID
                ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
            };
            
            const notificacionActualizada = await prisma.notificacionesAutoridades.update({
                where: { idNotificacion: parseInt(idNotificacion) },
                data: updatePayload,
                include: { emergencia: true }
            });
            return notificacionActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Notificación a autoridades no encontrada o ID de emergencia no válido.');
            }
            throw new Error(`Error al actualizar la notificación a autoridades: ${error.message}`);
        }
    },

    async deleteNotificacion(idNotificacion) {
        try {
            const notificacionEliminada = await prisma.notificacionesAutoridades.delete({
                where: { idNotificacion: parseInt(idNotificacion) },
            });
            return notificacionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Notificación a autoridades no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la notificación a autoridades: ${error.message}`);
        }
    }
};

module.exports = NotificacionesAutoridadesService;