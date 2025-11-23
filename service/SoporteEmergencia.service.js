const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const SoporteEmergenciaService = {
    async getSoporte(idSoporte) {
        try {
            const soporte = await prisma.soporteEmergencia.findUnique({
                where: { idSoporte: parseInt(idSoporte) },
                include: {
                    emergencia: { select: { idEmergencia: true, descripcion: true, estado: true } }
                }
            });
            return soporte;
        } catch (error) {
            throw new Error(`Error al obtener el registro de Soporte de Emergencia: ${error.message}`);
        }
    },

    async getSoportes() {
        try {
            const soportes = await prisma.soporteEmergencia.findMany({
                include: { emergencia: { select: { idEmergencia: true } } }
            });
            return soportes;
        } catch (error) {
            throw new Error(`Error al obtener los registros de Soporte de Emergencia: ${error.message}`);
        }
    },

    async createSoporte(data) {
        try {
            // Relación 1:1 obligatoria con Emergencias
            if (!data.emergenciaId) {
                throw new Error('Debe proporcionar el ID de la emergencia (emergenciaId) a la que se asocia el soporte.');
            }

            const nuevoSoporte = await prisma.soporteEmergencia.create({
                data: {
                    horaInicio: data.horaInicio ? new Date(data.horaInicio) : new Date(),
                    horaFin: data.horaFin ? new Date(data.horaFin) : null,
                    estadoSoporte: data.estadoSoporte,
                    responsable: data.responsable,
                    // Conexión 1:1. Prisma verifica la unicidad.
                    emergencia: { connect: { idEmergencia: data.emergenciaId } },
                },
                include: { emergencia: true }
            });
            return nuevoSoporte;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('La emergencia ya tiene un registro de soporte de emergencia asignado.');
            }
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: La emergencia asociada no existe.');
            }
            throw new Error(`Error al crear el registro de Soporte de Emergencia: ${error.message}`);
        }
    },

    async updateSoporte(idSoporte, data) {
        try {
            // Filtramos emergenciaId para mantener la integridad de la relación 1:1.
            const { emergenciaId, ...updateData } = data; 
            
            const soporteActualizado = await prisma.soporteEmergencia.update({
                where: { idSoporte: parseInt(idSoporte) },
                data: {
                    ...updateData,
                    ...(updateData.horaInicio && { horaInicio: new Date(updateData.horaInicio) }),
                    ...(updateData.horaFin && { horaFin: new Date(updateData.horaFin) }),
                },
                include: { emergencia: true }
            });
            return soporteActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de Soporte de Emergencia no encontrado.');
            }
            throw new Error(`Error al actualizar el registro de Soporte de Emergencia: ${error.message}`);
        }
    },

    async deleteSoporte(idSoporte) {
        try {
            const soporteEliminado = await prisma.soporteEmergencia.delete({
                where: { idSoporte: parseInt(idSoporte) },
            });
            return soporteEliminado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de Soporte de Emergencia no encontrado para eliminar.');
            }
           
            if (error.code === 'P2003') {
                throw new Error('No se puede eliminar el soporte porque tiene bitácoras asociadas.');
            }
            throw new Error(`Error al eliminar el registro de Soporte de Emergencia: ${error.message}`);
        }
    }
};

module.exports = SoporteEmergenciaService;