const SoporteEmergenciaService = require('../service/SoporteEmergencia.service');

const SoporteEmergenciaController = {
    async getSoporte(req, res) {
        try {
            const idSoporte = parseInt(req.params.idSoporte);
            if (isNaN(idSoporte)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const soporte = await SoporteEmergenciaService.getSoporte(idSoporte);
            if (!soporte) return res.status(404).json({ error: 'Registro de Soporte de Emergencia no encontrado.' });
            
            res.status(200).json(soporte);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getSoportes(req, res) {
        try {
            const soportes = await SoporteEmergenciaService.getSoportes();
            res.status(200).json(soportes);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createSoporte(req, res) {
        try {
            const data = req.body;
            if (!data.emergenciaId || !data.estadoSoporte) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: emergenciaId, estadoSoporte.' });
            }
            
            const nuevoSoporte = await SoporteEmergenciaService.createSoporte(data);
            res.status(201).json(nuevoSoporte); 
        } catch (error) {
            if (error.message.includes('ya tiene un registro de soporte')) {
                // Conflicto por unicidad (P2002)
                return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Error de conexión')) {
                // ID de emergencia no válido (P2025)
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateSoporte(req, res) {
        try {
            const idSoporte = parseInt(req.params.idSoporte);
            if (isNaN(idSoporte)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            // Quitamos emergenciaId para mantener la unicidad de la relación 1:1
            delete data.emergenciaId; 

            const soporteActualizado = await SoporteEmergenciaService.updateSoporte(idSoporte, data);

            res.status(200).json(soporteActualizado);
        } catch (error) {
            if (error.message.includes('Registro de Soporte de Emergencia no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteSoporte(req, res) {
        try {
            const idSoporte = parseInt(req.params.idSoporte);
            if (isNaN(idSoporte)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const soporteEliminado = await SoporteEmergenciaService.deleteSoporte(idSoporte);
            res.status(200).json({ message: 'Registro de Soporte de Emergencia eliminado con éxito.', data: soporteEliminado }); 
        } catch (error) {
            if (error.message.includes('Registro de Soporte de Emergencia no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
             if (error.message.includes('tiene bitácoras asociadas')) {
                 return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = SoporteEmergenciaController;