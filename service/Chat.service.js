const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ChatService = {
    async getChat(idChat) {
        try {
            const chat = await prisma.chat.findUnique({
                where: { idChat: parseInt(idChat) },
                include: {
                    servicio: { select: { idServicio: true, estado: true } },
                    emergencia: { select: { idEmergencia: true, descripcion: true } },
                }
            });
            return chat;
        } catch (error) {
            throw new Error(`Error al obtener el registro de chat: ${error.message}`);
        }
    },

    async getChats() {
        try {
            const chats = await prisma.chat.findMany({
                 include: { 
                    servicio: { select: { idServicio: true } },
                    emergencia: { select: { idEmergencia: true } },
                 }
            });
            return chats;
        } catch (error) {
            throw new Error(`Error al obtener los registros de chat: ${error.message}`);
        }
    },

    async createChat(data) {
        try {
            
            if (data.servicioId && data.emergenciaId) {
                 throw new Error('Un chat no puede estar asociado a un Servicio y una Emergencia al mismo tiempo.');
            }
            if (!data.contenido || !data.remitente) {
                throw new Error('Debe proporcionar el contenido y el remitente del mensaje.');
            }
            
          
            if (!data.servicioId && !data.emergenciaId) {
                 throw new Error('El mensaje de chat debe estar asociado a un servicio (servicioId) o a una emergencia (emergenciaId).');
            }

            const nuevoChat = await prisma.chat.create({
                data: {
                    timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
                    contenido: data.contenido,
                    remitente: data.remitente, // 'Cliente', 'Conductor', 'Soporte', etc.
                    // Conexiones opcionales/exclusivas
                    ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                    ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
                },
                include: { servicio: true, emergencia: true }
            });
            return nuevoChat;
        } catch (error) {
            if (error.code === 'P2025') {
                 throw new Error('Error de conexión: ID de relación (Servicio o Emergencia) no válido.');
            }
            throw new Error(`Error al crear el registro de chat: ${error.message}`);
        }
    },

    async updateChat(idChat, data) {
        try {
             // Validación para evitar conflictos en las relaciones opcionales
            if (data.servicioId && data.emergenciaId) {
                 throw new Error('No se puede actualizar el registro para asociarlo a un Servicio y una Emergencia al mismo tiempo.');
            }

            const updatePayload = {
                timestamp: data.timestamp ? new Date(data.timestamp) : undefined,
                contenido: data.contenido,
                remitente: data.remitente,
                // Conexiones opcionales para actualizar
                ...(data.servicioId && { servicio: { connect: { idServicio: data.servicioId } } }),
                ...(data.emergenciaId && { emergencia: { connect: { idEmergencia: data.emergenciaId } } }),
            };
            
            const chatActualizado = await prisma.chat.update({
                where: { idChat: parseInt(idChat) },
                data: updatePayload,
                include: { servicio: true, emergencia: true }
            });
            return chatActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de chat no encontrado o ID de relación no válido.');
            }
            throw new Error(`Error al actualizar el registro de chat: ${error.message}`);
        }
    },

    async deleteChat(idChat) {
        try {
            const chatEliminado = await prisma.chat.delete({
                where: { idChat: parseInt(idChat) },
            });
            return chatEliminado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Registro de chat no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el registro de chat: ${error.message}`);
        }
    }
};

module.exports = ChatService;