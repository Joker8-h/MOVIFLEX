const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const UbicacionEmergenciaService = {
    async getUbicacion(idUbicacion) {
        try {
            const ubicacion = await prisma.ubicacionEmergencia.findUnique({
                where: { idUbicacion: parseInt(idUbicacion) },
                include: {
                    emergencia: { select: { idEmergencia: true, descripcion: true, estado: true } }
                }
            });
            return ubicacion;
        } catch (error) {
            throw new Error(`Error al obtener la ubicación de emergencia: ${error.message}`);
        }
    },

    async getUbicaciones() {
        try {
            const ubicaciones = await prisma.ubicacionEmergencia.findMany({
                include: { emergencia: { select: { idEmergencia: true, estado: true } } }
            });
            return ubicaciones;
        } catch (error) {
            throw new Error(`Error al obtener las ubicaciones de emergencia: ${error.message}`);
        }
    },

    async createUbicacion(data) {
        try {
            // Relación 1:1 obligatoria con Emergencias
            if (!data.emergenciaId) {
                throw new Error('Debe proporcionar el ID de la emergencia (emergenciaId) para asignar la ubicación.');
            }
            if (data.latitud === undefined || data.longitud === undefined) {
                 throw new Error('Debe proporcionar latitud y longitud.');
            }

            const nuevaUbicacion = await prisma.ubicacionEmergencia.create({
                data: {
                    latitud: data.latitud,
                    longitud: data.longitud,
                    direccion: data.direccion,
                    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
                    // Conexión 1:1. Prisma verifica la unicidad del emergenciaId.
                    emergencia: { connect: { idEmergencia: data.emergenciaId } },
                },
                include: { emergencia: true }
            });
            return nuevaUbicacion;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('La emergencia ya tiene una ubicación de emergencia asignada.');
            }
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: La emergencia asociada no existe.');
            }
            throw new Error(`Error al crear la ubicación de emergencia: ${error.message}`);
        }
    },

    async updateUbicacion(idUbicacion, data) {
        try {
            // Filtramos emergenciaId para mantener la integridad de la relación 1:1.
            const { emergenciaId, ...updateData } = data; 
            
            const ubicacionActualizada = await prisma.ubicacionEmergencia.update({
                where: { idUbicacion: parseInt(idUbicacion) },
                data: {
                    ...updateData,
                    ...(updateData.timestamp && { timestamp: new Date(updateData.timestamp) })
                },
                include: { emergencia: true }
            });
            return ubicacionActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Ubicación de emergencia no encontrada.');
            }
            throw new Error(`Error al actualizar la ubicación de emergencia: ${error.message}`);
        }
    },

    async deleteUbicacion(idUbicacion) {
        try {
            const ubicacionEliminada = await prisma.ubicacionEmergencia.delete({
                where: { idUbicacion: parseInt(idUbicacion) },
            });
            return ubicacionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Ubicación de emergencia no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la ubicación de emergencia: ${error.message}`);
        }
    }
};

module.exports = UbicacionEmergenciaService;