const EmergenciaService = require('../service/Emergencia.service');

const EmergenciaController = {
    async getEmergencia(req, res) {
        try {
            const idEmergencia = parseInt(req.params.idEmergencia);
            if (isNaN(idEmergencia)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const emergencia = await EmergenciaService.getEmergencia(idEmergencia);
            if (!emergencia) return res.status(404).json({ error: 'Emergencia no encontrada.' });
            
            res.status(200).json(emergencia);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getEmergencias(req, res) {
        try {
            const emergencias = await EmergenciaService.getEmergencias();
            res.status(200).json(emergencias);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createEmergencia(req, res) {
        try {
            const data = req.body;
            if (!data.estado || !data.tipo) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: estado, tipo.' });
            }
            
            const nuevaEmergencia = await EmergenciaService.createEmergencia(data);
            res.status(201).json(nuevaEmergencia); 
        } catch (error) {
            if (error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateEmergencia(req, res) {
        try {
            const idEmergencia = parseInt(req.params.idEmergencia);
            if (isNaN(idEmergencia)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const emergenciaActualizada = await EmergenciaService.updateEmergencia(idEmergencia, data);

            res.status(200).json(emergenciaActualizada);
        } catch (error) {
            if (error.message.includes('Emergencia no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteEmergencia(req, res) {
        try {
            const idEmergencia = parseInt(req.params.idEmergencia);
            if (isNaN(idEmergencia)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const emergenciaEliminada = await EmergenciaService.deleteEmergencia(idEmergencia);
            res.status(200).json({ message: 'Emergencia eliminada con éxito.', data: emergenciaEliminada }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Emergencia no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = EmergenciaController;