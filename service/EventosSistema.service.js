const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const EventosSistemaService = {
    async getEvento(idEvento) {
        try {
            const evento = await prisma.eventosSistema.findUnique({
                where: { idEvento: parseInt(idEvento) },
                include: {
                    usuarioSistema: { select: { idUsuariosSistema: true, nombreUsuario: true } }
                }
            });
            return evento;
        } catch (error) {
            throw new Error(`Error al obtener el evento de sistema: ${error.message}`);
        }
    },

    async getEventos() {
        try {
            const eventos = await prisma.eventosSistema.findMany({

                 orderBy: { timestamp: 'desc' },
                 include: { usuarioSistema: { select: { nombreUsuario: true } } }
            });
            return eventos;
        } catch (error) {
            throw new Error(`Error al obtener los eventos de sistema: ${error.message}`);
        }
    },

    async createEvento(data) {
        try {
            if (!data.tipoEvento || !data.descripcion) {
                throw new Error('Debe proporcionar el tipo de evento y la descripción.');
            }
            
            const nuevoEvento = await prisma.eventosSistema.create({
                data: {
                    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
                    tipoEvento: data.tipoEvento, // Ej: 'LOGIN', 'LOGOUT', 'CREACION_EMERGENCIA', 'UPDATE_VEHICULO'
                    descripcion: data.descripcion,
                    entidadAfectada: data.entidadAfectada, // Ej: 'Clientes', 'Emergencias', 'Servicio'
                    idEntidadAfectada: data.idEntidadAfectada,
                    // Relación N:1 opcional con UsuariosSistema
                    ...(data.usuarioSistemaId && { usuarioSistema: { connect: { idUsuariosSistema: data.usuarioSistemaId } } }),
                },
                include: { usuarioSistema: true }
            });
            return nuevoEvento;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: El ID de usuario del sistema proporcionado no existe.');
            }
            throw new Error(`Error al crear el evento de sistema: ${error.message}`);
        }
    },

   

    async deleteEvento(idEvento) {
        try {
            // La eliminación de registros de auditoría debe ser un proceso restringido.
            const eventoEliminado = await prisma.eventosSistema.delete({
                where: { idEvento: parseInt(idEvento) },
            });
            return eventoEliminado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Evento de sistema no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el evento de sistema: ${error.message}`);
        }
    }
};

module.exports = EventosSistemaService;