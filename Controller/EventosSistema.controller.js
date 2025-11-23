const EventosSistemaService = require('../service/EventosSistema.service');

const EventosSistemaController = {
    async getEvento(req, res) {
        try {
            const idEvento = parseInt(req.params.idEvento);
            if (isNaN(idEvento)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const evento = await EventosSistemaService.getEvento(idEvento);
            if (!evento) return res.status(404).json({ error: 'Evento de sistema no encontrado.' });
            
            res.status(200).json(evento);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getEventos(req, res) {
        try {
            const eventos = await EventosSistemaService.getEventos();
            res.status(200).json(eventos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createEvento(req, res) {
        try {
            const data = req.body;
            if (!data.tipoEvento || !data.descripcion) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: tipoEvento y descripcion.' });
            }
            
            const nuevoEvento = await EventosSistemaService.createEvento(data);
            res.status(201).json(nuevoEvento); 
        } catch (error) {
            if (error.message.includes('ID de usuario del sistema proporcionado no existe')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteEvento(req, res) {
        try {
            const idEvento = parseInt(req.params.idEvento);
            if (isNaN(idEvento)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const eventoEliminado = await EventosSistemaService.deleteEvento(idEvento);
            res.status(200).json({ message: 'Evento de sistema eliminado con éxito.', data: eventoEliminado }); 
        } catch (error) {
            if (error.message.includes('Evento de sistema no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
    
    
}

module.exports = EventosSistemaController;