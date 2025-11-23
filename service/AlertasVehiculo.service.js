const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const AlertasVehiculoService = {
    async getAlerta(idAlerta) {
        try {
            const alerta = await prisma.alertasVehiculo.findUnique({
                where: { idAlerta: parseInt(idAlerta) },
                include: {
                    vehiculo: { select: { idVehiculo: true, placa: true, modelo: true } }
                }
            });
            return alerta;
        } catch (error) {
            throw new Error(`Error al obtener la alerta de vehículo: ${error.message}`);
        }
    },

    async getAlertas() {
        try {
            const alertas = await prisma.alertasVehiculo.findMany({
                include: { vehiculo: { select: { idVehiculo: true, placa: true } } }
            });
            return alertas;
        } catch (error) {
            throw new Error(`Error al obtener las alertas de vehículo: ${error.message}`);
        }
    },

    async createAlerta(data) {
        try {
            const nuevaAlerta = await prisma.alertasVehiculo.create({
                data: {
                    tipoAlerta: data.tipoAlerta,
                    descripcion: data.descripcion,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : new Date(),
                    vehiculo: { connect: { idVehiculo: data.vehiculoId } },
                },
                include: { vehiculo: true }
            });
            return nuevaAlerta;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El vehículo asociado no existe.');
            }
            throw new Error(`Error al crear la alerta de vehículo: ${error.message}`);
        }
    },

    async updateAlerta(idAlerta, data) {
        try {
            const alertaActualizada = await prisma.alertasVehiculo.update({
                where: { idAlerta: parseInt(idAlerta) },
                data: {
                    tipoAlerta: data.tipoAlerta,
                    descripcion: data.descripcion,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : undefined,
                    ...(data.vehiculoId && { vehiculo: { connect: { idVehiculo: data.vehiculoId } } }),
                },
                include: { vehiculo: true }
            });
            return alertaActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Alerta no encontrada o ID de vehículo no válido.');
            }
            throw new Error(`Error al actualizar la alerta de vehículo: ${error.message}`);
        }
    },

    async deleteAlerta(idAlerta) {
        try {
            const alertaEliminada = await prisma.alertasVehiculo.delete({
                where: { idAlerta: parseInt(idAlerta) },
            });
            return alertaEliminada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Alerta no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la alerta de vehículo: ${error.message}`);
        }
    }
};

module.exports = AlertasVehiculoService;