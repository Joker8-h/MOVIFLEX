const ChatService = require('../service/Chat.service');

const ChatController = {
    async getChat(req, res) {
        try {
            const idChat = parseInt(req.params.idChat);
            if (isNaN(idChat)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const chat = await ChatService.getChat(idChat);
            if (!chat) return res.status(404).json({ error: 'Registro de chat no encontrado.' });
            
            res.status(200).json(chat);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getChats(req, res) {
        try {
            const chats = await ChatService.getChats();
            res.status(200).json(chats);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createChat(req, res) {
        try {
            const data = req.body;
            if (!data.contenido || !data.remitente) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: contenido, remitente.' });
            }
            
            const nuevoChat = await ChatService.createChat(data);
            res.status(201).json(nuevoChat); 
        } catch (error) {
            // 400 Bad Request para errores de validación de relaciones o campos faltantes (aunque el último se filtra antes)
            if (error.message.includes('ID de relación no válido') || error.message.includes('no puede estar asociado') || error.message.includes('debe estar asociado')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateChat(req, res) {
        try {
            const idChat = parseInt(req.params.idChat);
            if (isNaN(idChat)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const chatActualizado = await ChatService.updateChat(idChat, data);

            res.status(200).json(chatActualizado);
        } catch (error) {
            if (error.message.includes('Registro de chat no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('ID de relación no válido') || error.message.includes('no puede actualizar')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteChat(req, res) {
        try {
            const idChat = parseInt(req.params.idChat);
            if (isNaN(idChat)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const chatEliminado = await ChatService.deleteChat(idChat);
            res.status(200).json({ message: 'Registro de chat eliminado con éxito.', data: chatEliminado }); 
        } catch (error) {
            if (error.message.includes('Registro de chat no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ChatController;