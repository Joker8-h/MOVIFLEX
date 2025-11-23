const BitacoraSoporteService = require('../service/BitacoraSoporte.service');

const BitacoraSoporteController = {
    async getBitacora(req, res) {
        try {
            const idBitacora = parseInt(req.params.idBitacora);
            if (isNaN(idBitacora)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const bitacora = await BitacoraSoporteService.getBitacora(idBitacora);
            if (!bitacora) return res.status(404).json({ error: 'Registro de bitácora no encontrado.' });
            
            res.status(200).json(bitacora);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getBitacoras(req, res) {
        try {
            const bitacoras = await BitacoraSoporteService.getBitacoras();
            res.status(200).json(bitacoras);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createBitacora(req, res) {
        try {
            const data = req.body;
            if (!data.soporteEmergenciaId || !data.accion) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: soporteEmergenciaId, accion.' });
            }
            
            const nuevaBitacora = await BitacoraSoporteService.createBitacora(data);
            res.status(201).json(nuevaBitacora); 
        } catch (error) {
            if (error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            if (error.message.includes('acción realizada')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateBitacora(req, res) {
        try {
            const idBitacora = parseInt(req.params.idBitacora);
            if (isNaN(idBitacora)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const bitacoraActualizada = await BitacoraSoporteService.updateBitacora(idBitacora, data);

            res.status(200).json(bitacoraActualizada);
        } catch (error) {
            if (error.message.includes('Registro de bitácora no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('ID de soporte no válido')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteBitacora(req, res) {
        try {
            const idBitacora = parseInt(req.params.idBitacora);
            if (isNaN(idBitacora)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const bitacoraEliminada = await BitacoraSoporteService.deleteBitacora(idBitacora);
            res.status(200).json({ message: 'Registro de bitácora eliminado con éxito.', data: bitacoraEliminada }); 
        } catch (error) {
            if (error.message.includes('Registro de bitácora no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = BitacoraSoporteController;