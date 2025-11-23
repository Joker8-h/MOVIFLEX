const { PrismaClient, MetodoPago } = require('@prisma/client');
const prisma = new PrismaClient();

const PagoService = {
    async getPago(idPago) {
        try {
            const pago = await prisma.pagos.findUnique({
                where: { idPago: parseInt(idPago) },
                include: {
                    servicio: { select: { idServicio: true, origen: true, destino: true } }
                }
            });
            return pago;
        } catch (error) {
            throw new Error(`Error al obtener el pago: ${error.message}`);
        }
    },

    async getPagos() {
        try {
            const pagos = await prisma.pagos.findMany({
                include: { servicio: { select: { idServicio: true } } }
            });
            return pagos;
        } catch (error) {
            throw new Error(`Error al obtener los pagos: ${error.message}`);
        }
    },

    async createPago(data) {
        try {
            if (data.metodo && !MetodoPago[data.metodo]) {
                throw new Error(`Método de pago inválido. Debe ser uno de: ${Object.keys(MetodoPago).join(', ')}`);
            }

            const nuevoPago = await prisma.pagos.create({
                data: {
                    monto: data.monto,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : new Date(),
                    metodo: data.metodo,
                    estado: data.estado,
                    comprobanteUrl: data.comprobanteUrl,
                    servicio: { connect: { idServicio: data.servicioId } },
                },
                include: { servicio: true }
            });
            return nuevoPago;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El servicio asociado no existe.');
            }
            throw new Error(`Error al crear el pago: ${error.message}`);
        }
    },

    async updatePago(idPago, data) {
        try {
             if (data.metodo && data.metodo in MetodoPago) {
                if (!MetodoPago[data.metodo]) {
                    throw new Error(`Método de pago inválido. Debe ser uno de: ${Object.keys(MetodoPago).join(', ')}`);
                }
            }

            const pagoActualizado = await prisma.pagos.update({
                where: { idPago: parseInt(idPago) },
                data: {
                    monto: data.monto,
                    fechaHora: data.fechaHora ? new Date(data.fechaHora) : undefined,
                    metodo: data.metodo,
                    estado: data.estado,
                    comprobanteUrl: data.comprobanteUrl,
                    ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                },
                include: { servicio: true }
            });
            return pagoActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Pago no encontrado o ID de servicio no válido.');
            }
            throw new Error(`Error al actualizar el pago: ${error.message}`);
        }
    },

    async deletePago(idPago) {
        try {
            const pagoEliminado = await prisma.pagos.delete({
                where: { idPago: parseInt(idPago) },
            });
            return pagoEliminado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Pago no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el pago: ${error.message}`);
        }
    }
};

module.exports = PagoService;