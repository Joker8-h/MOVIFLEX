const { PrismaClient, MotivoCancelacion } = require('@prisma/client');
const prisma = new PrismaClient();

const CancelacionService = {
    async getCancelacion(idCancelacion) {
        try {
            const cancelacion = await prisma.cancelacion.findUnique({
                where: { idCancelacion: parseInt(idCancelacion) },
                include: {
                    servicio: { select: { idServicio: true, origen: true, destino: true } }
                }
            });
            return cancelacion;
        } catch (error) {
            throw new Error(`Error al obtener el registro de cancelación: ${error.message}`);
        }
    },

    async getCancelaciones() {
        try {
            const cancelaciones = await prisma.cancelacion.findMany({
                include: { servicio: { select: { idServicio: true, origen: true, destino: true } } }
            });
            return cancelaciones;
        } catch (error) {
            throw new Error(`Error al obtener los registros de cancelación: ${error.message}`);
        }
    },

    async createCancelacion(data) {
        try {
            // Validación del enum MotivoCancelacion (opcional si ya confías en la validación de la capa de controller)
            if (data.motivo && !MotivoCancelacion[data.motivo]) {
                throw new Error(`Motivo de cancelación inválido. Debe ser uno de: ${Object.keys(MotivoCancelacion).join(', ')}`);
            }

            const nuevaCancelacion = await prisma.cancelacion.create({
                data: {
                    motivo: data.motivo,
                    comentarios: data.comentarios,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : new Date(),
                    // CONEXIÓN OBLIGATORIA
                    servicio: { connect: { idServicio: data.servicioId } },
                },
                include: { servicio: true }
            });
            return nuevaCancelacion;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El servicio asociado no existe.');
            }
            throw new Error(`Error al crear el registro de cancelación: ${error.message}`);
        }
    },

    async updateCancelacion(idCancelacion, data) {
        try {
             if (data.motivo && !MotivoCancelacion[data.motivo]) {
                throw new Error(`Motivo de cancelación inválido. Debe ser uno de: ${Object.keys(MotivoCancelacion).join(', ')}`);
            }

            const cancelacionActualizada = await prisma.cancelacion.update({
                where: { idCancelacion: parseInt(idCancelacion) },
                data: {
                    motivo: data.motivo,
                    comentarios: data.comentarios,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : undefined,
                    // Permite reasignar el servicio
                    ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                },
                include: { servicio: true }
            });
            return cancelacionActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Cancelación no encontrada o ID de servicio no válido.');
            }
            throw new Error(`Error al actualizar el registro de cancelación: ${error.message}`);
        }
    },

    async deleteCancelacion(idCancelacion) {
        try {
            const cancelacionEliminada = await prisma.cancelacion.delete({
                where: { idCancelacion: parseInt(idCancelacion) },
            });
            return cancelacionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Cancelación no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar el registro de cancelación: ${error.message}`);
        }
    }
};

module.exports = CancelacionService;