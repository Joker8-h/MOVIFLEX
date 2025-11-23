const HistorialLlamadasService = require('../service/HistorialLlamadas.service');

const HistorialLlamadasController = {
    async getHistorial(req, res) {
        try {
            const idLlamada = parseInt(req.params.idLlamada);
            if (isNaN(idLlamada)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const llamada = await HistorialLlamadasService.getHistorial(idLlamada);
            if (!llamada) return res.status(404).json({ error: 'Registro de llamada no encontrado.' });
            
            res.status(200).json(llamada);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getHistorias(req, res) {
        try {
            const llamadas = await HistorialLlamadasService.getHistorias();
            res.status(200).json(llamadas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createHistorial(req, res) {
        try {
            const data = req.body;
            if (!data.tipoLlamada || data.duracion === undefined) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: tipoLlamada, duracion.' });
            }
            
            const nuevaLlamada = await HistorialLlamadasService.createHistorial(data);
            res.status(201).json(nuevaLlamada); 
        } catch (error) {
            if (error.message.includes('ID de relación no válido') || error.message.includes('no puede estar asociado') || error.message.includes('Debe proporcionar el tipo')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateHistorial(req, res) {
        try {
            const idLlamada = parseInt(req.params.idLlamada);
            if (isNaN(idLlamada)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const llamadaActualizada = await HistorialLlamadasService.updateHistorial(idLlamada, data);

            res.status(200).json(llamadaActualizada);
        } catch (error) {
            if (error.message.includes('Registro de historial de llamada no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('ID de relación no válido') || error.message.includes('no puede actualizar')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteHistorial(req, res) {
        try {
            const idLlamada = parseInt(req.params.idLlamada);
            if (isNaN(idLlamada)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const llamadaEliminada = await HistorialLlamadasService.deleteHistorial(idLlamada);
            res.status(200).json({ message: 'Registro de historial de llamada eliminado con éxito.', data: llamadaEliminada }); 
        } catch (error) {
            if (error.message.includes('Registro de historial de llamada no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = HistorialLlamadasController;