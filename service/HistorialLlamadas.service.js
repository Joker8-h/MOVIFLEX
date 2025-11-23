const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const HistorialLlamadasService = {
    async getHistorial(idLlamada) {
        try {
            const llamada = await prisma.historialLlamadas.findUnique({
                where: { idLlamada: parseInt(idLlamada) },
                include: {
                    servicio: { select: { idServicio: true, estado: true } },
                    emergencia: { select: { idEmergencia: true, descripcion: true } },
                }
            });
            return llamada;
        } catch (error) {
            throw new Error(`Error al obtener el registro de llamada: ${error.message}`);
        }
    },

    async getHistorias() {
        try {
            const llamadas = await prisma.historialLlamadas.findMany({
                 include: { 
                    servicio: { select: { idServicio: true } },
                    emergencia: { select: { idEmergencia: true } },
                 }
            });
            return llamadas;
        } catch (error) {
            throw new Error(`Error al obtener el historial de llamadas: ${error.message}`);
        }
    },

    async createHistorial(data) {
        try {
            // Validación: Un registro de llamada no puede asociarse a un Servicio y una Emergencia a la vez.
            if (data.servicioId && data.emergenciaId) {
                 throw new Error('Un historial de llamada no puede estar asociado a un Servicio y una Emergencia al mismo tiempo.');
            }
            if (!data.tipoLlamada || data.duracion === undefined) {
                throw new Error('Debe proporcionar el tipo de llamada (e.g., "Entrante", "Saliente") y la duración en segundos.');
            }

            const nuevaLlamada = await prisma.historialLlamadas.create({
                data: {
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : new Date(),
                    tipoLlamada: data.tipoLlamada,
                    duracion: data.duracion,
                    origen: data.origen,
                    destino: data.destino,
                    grabacionUrl: data.grabacionUrl,
                    // Conexiones opcionales
                    ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                    ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
                },
                include: { servicio: true, emergencia: true }
            });
            return nuevaLlamada;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: ID de relación (Servicio o Emergencia) no válido.');
            }
            throw new Error(`Error al crear el registro de historial de llamada: ${error.message}`);
        }
    },

    async updateHistorial(idLlamada, data) {
        try {
             // Validación para evitar conflictos en las relaciones opcionales
            if (data.servicioId && data.emergenciaId) {
                 throw new Error('No se puede actualizar el registro para asociarlo a un Servicio y una Emergencia al mismo tiempo.');
            }

            const updatePayload = {
                fechaHora: data.fechaHora ? new Date(data.fechaHora) : undefined,
                tipoLlamada: data.tipoLlamada,
                duracion: data.duracion,
                origen: data.origen,
                destino: data.destino,
                grabacionUrl: data.grabacionUrl,
                // Conexiones opcionales para actualizar
                ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
            };
            
            const llamadaActualizada = await prisma.historialLlamadas.update({
                where: { idLlamada: parseInt(idLlamada) },
                data: updatePayload,
                include: { servicio: true, emergencia: true }
            });
            return llamadaActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de historial de llamada no encontrado o ID de relación no válido.');
            }
            throw new Error(`Error al actualizar el registro de historial de llamada: ${error.message}`);
        }
    },

    async deleteHistorial(idLlamada) {
        try {
            const llamadaEliminada = await prisma.historialLlamadas.delete({
                where: { idLlamada: parseInt(idLlamada) },
            });
            return llamadaEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de historial de llamada no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el registro de historial de llamada: ${error.message}`);
        }
    }
};

module.exports = HistorialLlamadasService;