const UbicacionEmergenciaService = require('../service/UbicacionEmergencia.service');

const UbicacionEmergenciaController = {
    async getUbicacion(req, res) {
        try {
            const idUbicacion = parseInt(req.params.idUbicacion);
            if (isNaN(idUbicacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const ubicacion = await UbicacionEmergenciaService.getUbicacion(idUbicacion);
            if (!ubicacion) return res.status(404).json({ error: 'Ubicación de emergencia no encontrada.' });
            
            res.status(200).json(ubicacion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getUbicaciones(req, res) {
        try {
            const ubicaciones = await UbicacionEmergenciaService.getUbicaciones();
            res.status(200).json(ubicaciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createUbicacion(req, res) {
        try {
            const data = req.body;
            if (!data.emergenciaId || data.latitud === undefined || data.longitud === undefined) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: emergenciaId, latitud, longitud.' });
            }
            
            const nuevaUbicacion = await UbicacionEmergenciaService.createUbicacion(data);
            res.status(201).json(nuevaUbicacion); 
        } catch (error) {
            if (error.message.includes('ya tiene una ubicación') || error.message.includes('Error de conexión')) {
                // Conflicto por unicidad (P2002) o ID no encontrado (P2025)
                return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('latitud y longitud')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateUbicacion(req, res) {
        try {
            const idUbicacion = parseInt(req.params.idUbicacion);
            if (isNaN(idUbicacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            // Quitamos emergenciaId para mantener la unicidad de la relación 1:1
            delete data.emergenciaId; 

            const ubicacionActualizada = await UbicacionEmergenciaService.updateUbicacion(idUbicacion, data);

            res.status(200).json(ubicacionActualizada);
        } catch (error) {
            if (error.message.includes('Ubicación de emergencia no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteUbicacion(req, res) {
        try {
            const idUbicacion = parseInt(req.params.idUbicacion);
            if (isNaN(idUbicacion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const ubicacionEliminada = await UbicacionEmergenciaService.deleteUbicacion(idUbicacion);
            res.status(200).json({ message: 'Ubicación de emergencia eliminada con éxito.', data: ubicacionEliminada }); 
        } catch (error) {
            if (error.message.includes('Ubicación de emergencia no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = UbicacionEmergenciaController;