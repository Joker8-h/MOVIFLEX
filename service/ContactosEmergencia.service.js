const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ContactosEmergenciaService = {
    async getContacto(idContacto) {
        try {
            const contacto = await prisma.contactosEmergencia.findUnique({
                where: { idContacto: parseInt(idContacto) },
                include: {
                    cliente: { select: { idClientes: true, nombres: true, apellidos: true } }
                }
            });
            return contacto;
        } catch (error) {
            throw new Error(`Error al obtener el contacto de emergencia: ${error.message}`);
        }
    },

    async getContactos() {
        try {
            const contactos = await prisma.contactosEmergencia.findMany({
                include: { cliente: { select: { idClientes: true, nombres: true } } }
            });
            return contactos;
        } catch (error) {
            throw new Error(`Error al obtener los contactos de emergencia: ${error.message}`);
        }
    },

    async createContacto(data) {
        try {
            // Relación N:1 obligatoria con Clientes
            if (!data.clienteId) {
                throw new Error('Debe proporcionar el ID del cliente (clienteId) que registra el contacto.');
            }
            if (!data.nombreContacto || !data.telefono) {
                 throw new Error('Debe proporcionar el nombre y el teléfono del contacto.');
            }

            const nuevoContacto = await prisma.contactosEmergencia.create({
                data: {
                    nombreContacto: data.nombreContacto,
                    telefono: data.telefono,
                    relacion: data.relacion,
                    // Conexión N:1
                    cliente: { connect: { idClientes: data.clienteId } },
                },
                include: { cliente: true }
            });
            return nuevoContacto;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El cliente asociado no existe.');
            }
            throw new Error(`Error al crear el contacto de emergencia: ${error.message}`);
        }
    },

    async updateContacto(idContacto, data) {
        try {
            
            const updatePayload = {
                nombreContacto: data.nombreContacto,
                telefono: data.telefono,
                relacion: data.relacion,
                ...(data.clienteId && { cliente: { connect: { idClientes: data.clienteId } } }),
            };
            
            const contactoActualizado = await prisma.contactosEmergencia.update({
                where: { idContacto: parseInt(idContacto) },
                data: updatePayload,
                include: { cliente: true }
            });
            return contactoActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Contacto de emergencia no encontrado o ID de cliente no válido.');
            }
            throw new Error(`Error al actualizar el contacto de emergencia: ${error.message}`);
        }
    },

    async deleteContacto(idContacto) {
        try {
            const contactoEliminado = await prisma.contactosEmergencia.delete({
                where: { idContacto: parseInt(idContacto) },
            });
            return contactoEliminado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Contacto de emergencia no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el contacto de emergencia: ${error.message}`);
        }
    }
};

module.exports = ContactosEmergenciaService;