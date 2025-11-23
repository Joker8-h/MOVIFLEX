const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const VehiculoService = {
    async getVehiculo(idVehiculo) {
        try {
            const vehiculo = await prisma.vehiculo.findUnique({
                where: { idVehiculo: parseInt(idVehiculo) },
                include: {
                    conductor: true,
                    servicios: true,
                    alertas: true,
                }
            });
            return vehiculo;
        } catch (error) {
            throw new Error(`Error al obtener el vehículo: ${error.message}`);
        }
    },

    async getVehiculos() {
        try {
            const vehiculos = await prisma.vehiculo.findMany({
                include: { conductor: { select: { nombres: true, apellidos: true } } }
            });
            return vehiculos;
        } catch (error) {
            throw new Error(`Error al obtener los vehículos: ${error.message}`);
        }
    },

    async createVehiculo(data) {
        try {
            const nuevoVehiculo = await prisma.vehiculo.create({
                data: {
                    modelo: data.modelo,
                    marca: data.marca,
                    color: data.color,
                    tipo: data.tipo,
                    placa: data.placa,
                    // CONEXIÓN DE RELACIÓN OBLIGATORIA CON CONDUCTOR
                    conductor: { connect: { idConductores: data.conductorId } },
                },
                include: { conductor: true }
            });
            return nuevoVehiculo;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('La placa ya está registrada (violación de unicidad).');
            }
            if (error.code === 'P2025' && error.meta.target.includes('conductores')) {
                 throw new Error('El conductor asociado no existe.');
            }
            throw new Error(`Error al crear el vehículo: ${error.message}`);
        }
    },

    async updateVehiculo(idVehiculo, data) {
        try {
            const vehiculoActualizado = await prisma.vehiculo.update({
                where: { idVehiculo: parseInt(idVehiculo) },
                data: {
                    modelo: data.modelo,
                    marca: data.marca,
                    color: data.color,
                    tipo: data.tipo,
                    placa: data.placa,
                    // Permite reasignar el conductor si se proporciona conductorId
                    ...(data.conductorId && { conductor: { connect: { idConductores: data.conductorId } } }),
                },
                include: { conductor: true }
            });
            return vehiculoActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Vehículo no encontrado o ID de conductor no válido.');
            }
            throw new Error(`Error al actualizar el vehículo: ${error.message}`);
        }
    },

    async deleteVehiculo(idVehiculo) {
        try {
            const vehiculoEliminado = await prisma.vehiculo.delete({
                where: { idVehiculo: parseInt(idVehiculo) },
            });
            return vehiculoEliminado;
        } catch (error) {
            if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar el vehículo porque tiene registros relacionados (servicios, alertas).');
            }
            if (error.code === 'P2025') {
                throw new Error('Vehículo no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el vehículo: ${error.message}`);
        }
    }
};

module.exports = VehiculoService;