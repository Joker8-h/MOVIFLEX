const CalificacionService = require('../service/Calificacion.service');

const CalificacionController = {
    async getCalificacion(req, res) {
        try {
            const idCalificacion = parseInt(req.params.idCalificacion);
            if (isNaN(idCalificacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const calificacion = await CalificacionService.getCalificacion(idCalificacion);
            if (!calificacion) return res.status(404).json({ error: 'Calificación no encontrada.' });
            
            res.status(200).json(calificacion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getCalificaciones(req, res) {
        try {
            const calificaciones = await CalificacionService.getCalificaciones();
            res.status(200).json(calificaciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createCalificacion(req, res) {
        try {
            const data = req.body;
            
            const nuevaCalificacion = await CalificacionService.createCalificacion(data);
            res.status(201).json(nuevaCalificacion); 
        } catch (error) {
            if (error.message.includes('valor de la calificación')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateCalificacion(req, res) {
        try {
            const idCalificacion = parseInt(req.params.idCalificacion);
            if (isNaN(idCalificacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const calificacionActualizada = await CalificacionService.updateCalificacion(idCalificacion, data);

            res.status(200).json(calificacionActualizada);
        } catch (error) {
            if (error.message.includes('Calificación no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
             if (error.message.includes('valor de la calificación')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteCalificacion(req, res) {
        try {
            const idCalificacion = parseInt(req.params.idCalificacion);
            if (isNaN(idCalificacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const calificacionEliminada = await CalificacionService.deleteCalificacion(idCalificacion);
            res.status(200).json({ message: 'Calificación eliminada con éxito.', data: calificacionEliminada }); 
        } catch (error) {
            if (error.message.includes('Calificación no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            if (error.code === 'P2003' || error.message.includes('tiene referencias')) {
                 return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = CalificacionController;