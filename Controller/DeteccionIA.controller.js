const DeteccionIAService = require('../service/DeteccionIA.service');

const DeteccionIAController = {
    async getDeteccion(req, res) {
        try {
            const idDeteccion = parseInt(req.params.idDeteccion);
            if (isNaN(idDeteccion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const deteccion = await DeteccionIAService.getDeteccion(idDeteccion);
            if (!deteccion) return res.status(404).json({ error: 'Registro de Detección IA no encontrado.' });
            
            res.status(200).json(deteccion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getDetecciones(req, res) {
        try {
            const detecciones = await DeteccionIAService.getDetecciones();
            res.status(200).json(detecciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createDeteccion(req, res) {
        try {
            const data = req.body;
            if (!data.palabraClaveId || !data.resultado || !data.nivelAlerta) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: palabraClaveId, resultado, nivelAlerta.' });
            }
            
            const nuevaDeteccion = await DeteccionIAService.createDeteccion(data);
            res.status(201).json(nuevaDeteccion); 
        } catch (error) {
            if (error.message.includes('ID de relación no válido') || error.message.includes('no puede estar asociado')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateDeteccion(req, res) {
        try {
            const idDeteccion = parseInt(req.params.idDeteccion);
            if (isNaN(idDeteccion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const deteccionActualizada = await DeteccionIAService.updateDeteccion(idDeteccion, data);

            res.status(200).json(deteccionActualizada);
        } catch (error) {
            if (error.message.includes('Registro de Detección IA no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('ID de relación no válido') || error.message.includes('no puede actualizar')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteDeteccion(req, res) {
        try {
            const idDeteccion = parseInt(req.params.idDeteccion);
            if (isNaN(idDeteccion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const deteccionEliminada = await DeteccionIAService.deleteDeteccion(idDeteccion);
            res.status(200).json({ message: 'Registro de Detección IA eliminado con éxito.', data: deteccionEliminada }); 
        } catch (error) {
            if (error.message.includes('Registro de Detección IA no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = DeteccionIAController;