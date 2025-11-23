const ConductoresHasCalificacionService = require('../service/ConductoresHasCalificacion.service');

const ConductoresHasCalificacionController = {
    async getAsociacion(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const asociacion = await ConductoresHasCalificacionService.getAsociacion(id);
            if (!asociacion) return res.status(404).json({ error: 'Asociación no encontrada.' });
            
            res.status(200).json(asociacion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getAsociaciones(req, res) {
        try {
            const asociaciones = await ConductoresHasCalificacionService.getAsociaciones();
            res.status(200).json(asociaciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createAsociacion(req, res) {
        try {
            const data = req.body;
            if (!data.conductorId || !data.calificacionId) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: conductorId y calificacionId.' });
            }
            
            const nuevaAsociacion = await ConductoresHasCalificacionService.createAsociacion(data);
            res.status(201).json(nuevaAsociacion); 
        } catch (error) {
            if (error.message.includes('El ID de Conductor o Calificación no existe')) {
                return res.status(400).json({ error: error.message });
            }
            if (error.message.includes('La calificación ya ha sido asociada')) {
                return res.status(409).json({ error: error.message }); // 409 Conflict
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteAsociacion(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const asociacionEliminada = await ConductoresHasCalificacionService.deleteAsociacion(id);
            res.status(200).json({ message: 'Asociación eliminada con éxito.', data: asociacionEliminada }); 
        } catch (error) {
            if (error.message.includes('Asociación Conductor-Calificación no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ConductoresHasCalificacionController;