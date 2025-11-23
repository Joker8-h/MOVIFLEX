const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const TiposServicioService = {
    async getTipoServicio(idTipoServicio) {
        try {
            const tipoServicio = await prisma.tiposServicio.findUnique({
                where: { idTipoServicio: parseInt(idTipoServicio) },
                include: {
                    servicios: { select: { idServicio: true, origen: true, destino: true } }
                }
            });
            return tipoServicio;
        } catch (error) {
            throw new Error(`Error al obtener el tipo de servicio: ${error.message}`);
        }
    },

    async getTiposServicio() {
        try {
            const tiposServicio = await prisma.tiposServicio.findMany();
            return tiposServicio;
        } catch (error) {
            throw new Error(`Error al obtener los tipos de servicio: ${error.message}`);
        }
    },

    async createTipoServicio(data) {
        try {
            const nuevoTipoServicio = await prisma.tiposServicio.create({
                data: data,
            });
            return nuevoTipoServicio;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('El nombre del tipo de servicio ya existe (violación de unicidad).');
            }
            throw new Error(`Error al crear el tipo de servicio: ${error.message}`);
        }
    },

    async updateTipoServicio(idTipoServicio, data) {
        try {
            const tipoServicioActualizado = await prisma.tiposServicio.update({
                where: { idTipoServicio: parseInt(idTipoServicio) },
                data: data,
            });
            return tipoServicioActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Tipo de servicio no encontrado.');
            }
            if (error.code === 'P2002') {
                 throw new Error('El nombre del tipo de servicio ya existe (violación de unicidad).');
            }
            throw new Error(`Error al actualizar el tipo de servicio: ${error.message}`);
        }
    },

    async deleteTipoServicio(idTipoServicio) {
        try {
            const tipoServicioEliminado = await prisma.tiposServicio.delete({
                where: { idTipoServicio: parseInt(idTipoServicio) },
            });
            return tipoServicioEliminado;
        } catch (error) {
            if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar el tipo de servicio porque tiene servicios asociados.');
            }
            if (error.code === 'P2025') {
                throw new Error('Tipo de servicio no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el tipo de servicio: ${error.message}`);
        }
    }
};

module.exports = TiposServicioService;