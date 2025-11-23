const ConductorService = require('../service/Conductor.service');

const ConductorController = {
    async getConductor(req, res) {
        try {
            const idConductor = parseInt(req.params.idConductor);
            if (isNaN(idConductor)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const conductor = await ConductorService.getConductor(idConductor);
            if (!conductor) return res.status(404).json({ error: 'Conductor no encontrado.' });
            
            res.status(200).json(conductor);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getConductores(req, res) {
        try {
            const conductores = await ConductorService.getConductores();
            res.status(200).json(conductores);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createConductor(req, res) {
        try {
            const data = req.body;
            if (!data.email || !data.contrasenia || !data.nombres || !data.telefono) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: nombres, email, contrasenia, telefono.' });
            }
            const nuevoConductor = await ConductorService.createConductor(data);
            res.status(201).json(nuevoConductor); 
        } catch (error) {
            if (error.message.includes('violación de unicidad') || error.message.includes('cliente asociado no existe')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateConductor(req, res) {
        try {
            const idConductor = parseInt(req.params.idConductor);
            if (isNaN(idConductor)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const conductorActualizado = await ConductorService.updateConductor(idConductor, data);

            res.status(200).json(conductorActualizado);
        } catch (error) {
            if (error.message.includes('Conductor no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteConductor(req, res) {
        try {
            const idConductor = parseInt(req.params.idConductor);
            if (isNaN(idConductor)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const conductorEliminado = await ConductorService.deleteConductor(idConductor);
            res.status(200).json({ message: 'Conductor eliminado con éxito.', data: conductorEliminado }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Conductor no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ConductorController;