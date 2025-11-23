const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const EmergenciaService = {
    async getEmergencia(idEmergencia) {
        try {
            const emergencia = await prisma.emergencias.findUnique({
                where: { idEmergencia: parseInt(idEmergencia) },
                include: {
                    cliente: { select: { idClientes: true, nombres: true, apellidos: true } },
                    conductor: { select: { idConductores: true, nombres: true, apellidos: true } },
                    servicio: { select: { idServicio: true, origen: true, destino: true } },
                    ubicacionEmergencia: true,
                    deteccionIA: true,
                    contactosEmergencia: true,
                    notificacionesAutoridades: true,
                    soporte: true,
                }
            });
            return emergencia;
        } catch (error) {
            throw new Error(`Error al obtener la emergencia: ${error.message}`);
        }
    },

    async getEmergencias() {
        try {
            const emergencias = await prisma.emergencias.findMany({
                include: { ubicacionEmergencia: true, cliente: true, conductor: true }
            });
            return emergencias;
        } catch (error) {
            throw new Error(`Error al obtener las emergencias: ${error.message}`);
        }
    },

    async createEmergencia(data) {
        try {
            const nuevoEmergencia = await prisma.emergencias.create({
                data: {
                    estado: data.estado,
                    tipo: data.tipo,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : new Date(),
                    ...(data.clienteId && { cliente: { connect: { idClientes: data.clienteId } } }),
                    ...(data.conductorId && { conductor: { connect: { idConductores: data.conductorId } } }),
                    ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                    // RELACIÓN 1:1 ANIDADA: CREAR UBICACIÓN JUNTO CON LA EMERGENCIA
                    ...(data.ubicacion && { 
                        ubicacionEmergencia: { 
                            create: data.ubicacion 
                        } 
                    })
                },
                include: { ubicacionEmergencia: true }
            });
            return nuevoEmergencia;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El cliente, conductor o servicio asociado no existe.');
            }
            throw new Error(`Error al crear la emergencia: ${error.message}`);
        }
    },

    async updateEmergencia(idEmergencia, data) {
        try {
            const emergenciaActualizada = await prisma.emergencias.update({
                where: { idEmergencia: parseInt(idEmergencia) },
                data: {
                    estado: data.estado,
                    tipo: data.tipo,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : undefined,
                    ...(data.clienteId !== undefined && { cliente: data.clienteId ? { connect: { idClientes: data.clienteId } } : { disconnect: true } }),
                    ...(data.conductorId !== undefined && { conductor: data.conductorId ? { connect: { idConductores: data.conductorId } } : { disconnect: true } }),
                    ...(data.servicioId !== undefined && { servicio: data.servicioId ? { connect: { idServicio: data.servicioId } } : { disconnect: true } }),
                },
                include: { ubicacionEmergencia: true }
            });
            return emergenciaActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Emergencia no encontrada o ID de relación no válido.');
            }
            throw new Error(`Error al actualizar la emergencia: ${error.message}`);
        }
    },

    async deleteEmergencia(idEmergencia) {
        try {
            const emergenciaEliminada = await prisma.emergencias.delete({
                where: { idEmergencia: parseInt(idEmergencia) },
            });
            return emergenciaEliminada;
        } catch (error) {
            if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar la emergencia porque tiene registros relacionados (ubicación, detección IA, contactos, etc.).');
            }
            if (error.code === 'P2025') {
                throw new Error('Emergencia no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la emergencia: ${error.message}`);
        }
    }
};

module.exports = EmergenciaService;