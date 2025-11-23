const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const BitacoraSoporteService = {
    async getBitacora(idBitacora) {
        try {
            const bitacora = await prisma.bitacoraSoporte.findUnique({
                where: { idBitacora: parseInt(idBitacora) },
                include: {
                    soporteEmergencia: { select: { idSoporte: true, estadoSoporte: true, responsable: true } }
                }
            });
            return bitacora;
        } catch (error) {
            throw new Error(`Error al obtener el registro de bitácora: ${error.message}`);
        }
    },

    async getBitacoras() {
        try {
            const bitacoras = await prisma.bitacoraSoporte.findMany({
                include: { soporteEmergencia: { select: { idSoporte: true, estadoSoporte: true } } }
            });
            return bitacoras;
        } catch (error) {
            throw new Error(`Error al obtener los registros de bitácora: ${error.message}`);
        }
    },

    async createBitacora(data) {
        try {
            // Relación N:1 obligatoria con SoporteEmergencia
            if (!data.soporteEmergenciaId) {
                throw new Error('Debe proporcionar el ID del soporte de emergencia (soporteEmergenciaId) al que pertenece la bitácora.');
            }
            if (!data.accion) {
                throw new Error('Debe especificar la acción realizada.');
            }

            const nuevaBitacora = await prisma.bitacoraSoporte.create({
                data: {
                    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
                    accion: data.accion,
                    detalles: data.detalles,
                    // Conexión N:1
                    soporteEmergencia: { connect: { idSoporte: data.soporteEmergenciaId } },
                },
                include: { soporteEmergencia: true }
            });
            return nuevaBitacora;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El registro de soporte de emergencia asociado no existe.');
            }
            throw new Error(`Error al crear el registro de bitácora: ${error.message}`);
        }
    },

    async updateBitacora(idBitacora, data) {
        try {
            const updatePayload = {
                timestamp: data.timestamp ? new Date(data.timestamp) : undefined,
                accion: data.accion,
                detalles: data.detalles,
                // Permite reasignar a otro soporte
                ...(data.soporteEmergenciaId && { soporteEmergencia: { connect: { idSoporte: data.soporteEmergenciaId } } }),
            };
            
            const bitacoraActualizada = await prisma.bitacoraSoporte.update({
                where: { idBitacora: parseInt(idBitacora) },
                data: updatePayload,
                include: { soporteEmergencia: true }
            });
            return bitacoraActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de bitácora no encontrado o ID de soporte no válido.');
            }
            throw new Error(`Error al actualizar el registro de bitácora: ${error.message}`);
        }
    },

    async deleteBitacora(idBitacora) {
        try {
            const bitacoraEliminada = await prisma.bitacoraSoporte.delete({
                where: { idBitacora: parseInt(idBitacora) },
            });
            return bitacoraEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de bitácora no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el registro de bitácora: ${error.message}`);
        }
    }
};

module.exports = BitacoraSoporteService;