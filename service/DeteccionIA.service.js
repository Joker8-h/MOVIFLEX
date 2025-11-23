const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const DeteccionIAService = {
    async getDeteccion(idDeteccion) {
        try {
            const deteccion = await prisma.deteccionIA.findUnique({
                where: { idDeteccion: parseInt(idDeteccion) },
                include: {
                    palabraClave: true,
                    servicio: { select: { idServicio: true, origen: true } },
                    emergencia: { select: { idEmergencia: true, descripcion: true } },
                }
            });
            return deteccion;
        } catch (error) {
            throw new Error(`Error al obtener el registro de Detección IA: ${error.message}`);
        }
    },

    async getDetecciones() {
        try {
            const detecciones = await prisma.deteccionIA.findMany({
                include: { palabraClave: true }
            });
            return detecciones;
        } catch (error) {
            throw new Error(`Error al obtener los registros de Detección IA: ${error.message}`);
        }
    },

    async createDeteccion(data) {
        try {
            // Se requiere palabraClaveId
            if (!data.palabraClaveId) {
                throw new Error('Debe proporcionar el ID de la palabra clave detectada (palabraClaveId).');
            }

            // Validación: Asegurar que solo se envía servicioId o emergenciaId, no ambos.
            if (data.servicioId && data.emergenciaId) {
                 throw new Error('Un registro de Detección IA no puede estar asociado a un Servicio y una Emergencia al mismo tiempo.');
            }

            const nuevaDeteccion = await prisma.deteccionIA.create({
                data: {
                    resultado: data.resultado,
                    nivelAlerta: data.nivelAlerta,
                    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
                    // Conexiones
                    palabraClave: { connect: { idPalabra: data.palabraClaveId } },
                    ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                    ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
                },
                include: { palabraClave: true }
            });
            return nuevaDeteccion;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: ID de relación (Palabra Clave, Servicio o Emergencia) no válido.');
            }
            throw new Error(`Error al crear el registro de Detección IA: ${error.message}`);
        }
    },

    async updateDeteccion(idDeteccion, data) {
        try {
            // Validación: Asegurar que no se intenta cambiar ambas relaciones a la vez o a un estado inválido
            if (data.servicioId && data.emergenciaId) {
                 throw new Error('No se puede actualizar el registro para asociarlo a un Servicio y una Emergencia al mismo tiempo.');
            }

            const updatePayload = {
                resultado: data.resultado,
                nivelAlerta: data.nivelAlerta,
                timestamp: data.timestamp ? new Date(data.timestamp) : undefined,
                ...(data.palabraClaveId && { palabraClave: { connect: { idPalabra: data.palabraClaveId } } }),
                ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
            };

            const deteccionActualizada = await prisma.deteccionIA.update({
                where: { idDeteccion: parseInt(idDeteccion) },
                data: updatePayload,
                include: { palabraClave: true }
            });
            return deteccionActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de Detección IA no encontrado o ID de relación no válido.');
            }
            throw new Error(`Error al actualizar el registro de Detección IA: ${error.message}`);
        }
    },

    async deleteDeteccion(idDeteccion) {
        try {
            const deteccionEliminada = await prisma.deteccionIA.delete({
                where: { idDeteccion: parseInt(idDeteccion) },
            });
            return deteccionEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de Detección IA no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el registro de Detección IA: ${error.message}`);
        }
    }
};

module.exports = DeteccionIAService;