const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ConductorService = {
    async getConductor(idConductor) {
        try {
            const conductor = await prisma.conductores.findUnique({
                where: { idConductores: parseInt(idConductor) },
                include: {
                    vehiculos: true,
                    servicios: true,
                    roles: true,
                    calificaciones: true,
                    emergencias: true,
                    cliente: true, 
                }
            });
            return conductor;
        } catch (error) {
            throw new Error(`Error al obtener el conductor: ${error.message}`);
        }
    },

    async getConductores() {
        try {
            const conductores = await prisma.conductores.findMany({
                select: { idConductores: true, nombres: true, apellidos: true, estado: true, email: true, telefono: true }
            });
            return conductores;
        } catch (error) {
            throw new Error(`Error al obtener los conductores: ${error.message}`);
        }
    },

    async createConductor(data) {
        try {
            const nuevoConductor = await prisma.conductores.create({
                data: {
                    ...data,
                    // Si data.clienteId existe, conecta el conductor a ese cliente
                    ...(data.clienteId && { cliente: { connect: { idClientes: data.clienteId } } }),
                },
            });
            return nuevoConductor;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('El email ya está registrado (violación de unicidad).');
            }
            if (error.code === 'P2025' && error.meta.target.includes('clientes')) {
                 throw new Error('El cliente asociado no existe.');
            }
            throw new Error(`Error al crear el conductor: ${error.message}`);
        }
    },

    async updateConductor(idConductor, data) {
        try {
            const conductorActualizado = await prisma.conductores.update({
                where: { idConductores: parseInt(idConductor) },
                data: {
                    ...data,
                    // Permite conectar/desconectar del cliente
                    ...(data.clienteId !== undefined && { cliente: data.clienteId ? { connect: { idClientes: data.clienteId } } : { disconnect: true } }),
                },
            });
            return conductorActualizado;
        } catch (error) {
            if (error.code === 'P2025' && error.meta.modelName === 'Conductores') {
                throw new Error('Conductor no encontrado.');
            }
            throw new Error(`Error al actualizar el conductor: ${error.message}`);
        }
    },

    async deleteConductor(idConductor) {
        try {
            const conductorEliminado = await prisma.conductores.delete({
                where: { idConductores: parseInt(idConductor) },
            });
            return conductorEliminado;
        } catch (error) {
            if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar el conductor porque tiene registros relacionados (vehículos, servicios, etc.).');
            }
            if (error.code === 'P2025') {
                throw new Error('Conductor no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el conductor: ${error.message}`);
        }
    }
};

module.exports = ConductorService;