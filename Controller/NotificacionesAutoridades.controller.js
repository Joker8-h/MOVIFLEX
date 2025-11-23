const NotificacionesAutoridadesService = require('../service/NotificacionesAutoridades.service');

const NotificacionesAutoridadesController = {
    async getNotificacion(req, res) {
        try {
            const idNotificacion = parseInt(req.params.idNotificacion);
            if (isNaN(idNotificacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const notificacion = await NotificacionesAutoridadesService.getNotificacion(idNotificacion);
            if (!notificacion) return res.status(404).json({ error: 'Notificación a autoridades no encontrada.' });
            
            res.status(200).json(notificacion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getNotificaciones(req, res) {
        try {
            const notificaciones = await NotificacionesAutoridadesService.getNotificaciones();
            res.status(200).json(notificaciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createNotificacion(req, res) {
        try {
            const data = req.body;
            if (!data.emergenciaId || !data.autoridadNotificada || !data.metodoNotificacion) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: emergenciaId, autoridadNotificada, metodoNotificacion.' });
            }
            
            const nuevaNotificacion = await NotificacionesAutoridadesService.createNotificacion(data);
            res.status(201).json(nuevaNotificacion); 
        } catch (error) {
            if (error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            if (error.message.includes('Debe proporcionar')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateNotificacion(req, res) {
        try {
            const idNotificacion = parseInt(req.params.idNotificacion);
            if (isNaN(idNotificacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const notificacionActualizada = await NotificacionesAutoridadesService.updateNotificacion(idNotificacion, data);

            res.status(200).json(notificacionActualizada);
        } catch (error) {
            if (error.message.includes('Notificación a autoridades no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('ID de emergencia no válido')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteNotificacion(req, res) {
        try {
            const idNotificacion = parseInt(req.params.idNotificacion);
            if (isNaN(idNotificacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const notificacionEliminada = await NotificacionesAutoridadesService.deleteNotificacion(idNotificacion);
            res.status(200).json({ message: 'Notificación a autoridades eliminada con éxito.', data: notificacionEliminada }); 
        } catch (error) {
            if (error.message.includes('Notificación a autoridades no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = NotificacionesAutoridadesController;