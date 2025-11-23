
const { PrismaClient } = require('@prisma/client');


const prisma = new PrismaClient();

const ClienteService = {
    async getCliente(idCliente) {
        try {
            const cliente = await prisma.clientes.findUnique({ 
                where: {
                    idClientes: parseInt(idCliente) 
                },
               
                include: {
                    servicios: true,
                    roles: true,
                    configuracionSeguridad: true,
                }
            });
            return cliente;
        } catch (error) {
            console.error('Error al obtener el cliente:', error);
            throw error;
        }
    },

    async getClientes() {
        try {
            const clientes = await prisma.clientes.findMany();
            return clientes;
        } catch (error) {
            console.error('Error al obtener clientes:', error);
            throw error;
        }
    },

    async createCliente(clienteData) { 
        try {
            const nuevoCliente = await prisma.clientes.create({ 
                data: clienteData 
            });
            return nuevoCliente;
        } catch (error) {
             if (error.code === 'P2002') {
                throw new Error('El email ya está registrado.');
            }
            console.error('Error al crear el cliente:', error);
            throw error;
        }
    },

    async updateCliente(idCliente, clienteData) { 
        try {
            const clienteActualizado = await prisma.clientes.update({ 
                where: {
                    idClientes: parseInt(idCliente) 
                },
                data: clienteData
            });
            return clienteActualizado;
        } catch (error) {
            console.error('Error al actualizar el cliente:', error);
            throw error;
        }
    },

    async deleteCliente(idCliente) {
        try {
            const clienteEliminado = await prisma.clientes.delete({ 
                where: {
                    idClientes: parseInt(idCliente) 
                }
            });
            return clienteEliminado;
        } catch (error) {
             if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar el cliente porque tiene registros relacionados.');
            }
            console.error('Error al eliminar el cliente:', error);
            throw error;
        }
    }
}

module.exports = ClienteService;