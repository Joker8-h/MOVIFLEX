const CancelacionService = require('../service/Cancelacion.service');

const CancelacionController = {
    async getCancelacion(req, res) {
        try {
            const idCancelacion = parseInt(req.params.idCancelacion);
            if (isNaN(idCancelacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const cancelacion = await CancelacionService.getCancelacion(idCancelacion);
            if (!cancelacion) return res.status(404).json({ error: 'Registro de cancelación no encontrado.' });
            
            res.status(200).json(cancelacion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getCancelaciones(req, res) {
        try {
            const cancelaciones = await CancelacionService.getCancelaciones();
            res.status(200).json(cancelaciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createCancelacion(req, res) {
        try {
            const data = req.body;
            if (!data.motivo || !data.servicioId) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: motivo, servicioId.' });
            }
            
            const nuevaCancelacion = await CancelacionService.createCancelacion(data);
            res.status(201).json(nuevaCancelacion); 
        } catch (error) {
            if (error.message.includes('Motivo de cancelación inválido') || error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateCancelacion(req, res) {
        try {
            const idCancelacion = parseInt(req.params.idCancelacion);
            if (isNaN(idCancelacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const cancelacionActualizada = await CancelacionService.updateCancelacion(idCancelacion, data);

            res.status(200).json(cancelacionActualizada);
        } catch (error) {
            if (error.message.includes('Cancelación no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('Motivo de cancelación inválido') || error.message.includes('ID de servicio no válido')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteCancelacion(req, res) {
        try {
            const idCancelacion = parseInt(req.params.idCancelacion);
            if (isNaN(idCancelacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const cancelacionEliminada = await CancelacionService.deleteCancelacion(idCancelacion);
            res.status(200).json({ message: 'Registro de cancelación eliminado con éxito.', data: cancelacionEliminada }); 
        } catch (error) {
            if (error.message.includes('Cancelación no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = CancelacionController;