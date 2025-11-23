const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ServicioService = {
    async getServicio(idServicio) {
        try {
            const servicio = await prisma.servicio.findUnique({
                where: { idServicio: parseInt(idServicio) },
                include: {
                    cliente: true,
                    conductor: true,
                    vehiculo: true,
                    pagos: true,
                    calificaciones: true,
                    emergencias: true,
                }
            });
            return servicio;
        } catch (error) {
            throw new Error(`Error al obtener el servicio: ${error.message}`);
        }
    },

    async getServicios() {
        try {
            const servicios = await prisma.servicio.findMany({
                include: { cliente: true, conductor: true }
            });
            return servicios;
        } catch (error) {
            throw new Error(`Error al obtener los servicios: ${error.message}`);
        }
    },

    async createServicio(data) {
        try {
            const nuevoServicio = await prisma.servicio.create({
                data: {
                    origen: data.origen,
                    destino: data.destino,
                    distancia: data.distancia,
                    costoBase: data.costoBase,
                    requerimiento: data.requerimiento,
                    comentario: data.comentario,
                    // CONEXIÓN DE RELACIONES OBLIGATORIAS
                    cliente: { connect: { idClientes: data.clienteId } },
                    conductor: { connect: { idConductores: data.conductorId } },
                    vehiculo: { connect: { idVehiculo: data.vehiculoId } },
                },
                include: { cliente: true, conductor: true, vehiculo: true }
            });
            return nuevoServicio;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El cliente, conductor o vehículo no existe.');
            }
            throw new Error(`Error al crear el servicio: ${error.message}`);
        }
    },

    async updateServicio(idServicio, data) {
        try {
            const servicioActualizado = await prisma.servicio.update({
                where: { idServicio: parseInt(idServicio) },
                data: {
                    origen: data.origen,
                    destino: data.destino,
                    distancia: data.distancia,
                    costoBase: data.costoBase,
                    requerimiento: data.requerimiento,
                    comentario: data.comentario,
                    // Permite actualizar relaciones si se proporcionan los IDs
                    ...(data.clienteId && { cliente: { connect: { idClientes: data.clienteId } } }),
                    ...(data.conductorId && { conductor: { connect: { idConductores: data.conductorId } } }),
                    ...(data.vehiculoId && { vehiculo: { connect: { idVehiculo: data.vehiculoId } } }),
                },
                include: { cliente: true, conductor: true, vehiculo: true }
            });
            return servicioActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Servicio no encontrado o ID de relación no válido.');
            }
            throw new Error(`Error al actualizar el servicio: ${error.message}`);
        }
    },

    async deleteServicio(idServicio) {
        try {
            const servicioEliminado = await prisma.servicio.delete({
                where: { idServicio: parseInt(idServicio) },
            });
            return servicioEliminado;
        } catch (error) {
            if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar el servicio porque tiene registros relacionados (ej. pagos, calificaciones, chats).');
            }
            throw new Error(`Error al eliminar el servicio: ${error.message}`);
        }
    }
};

module.exports = ServicioService;