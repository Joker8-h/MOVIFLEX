const TiposServicioService = require('../service/TiposServicio.service');

const TiposServicioController = {
    async getTipoServicio(req, res) {
        try {
            const idTipoServicio = parseInt(req.params.idTipoServicio);
            if (isNaN(idTipoServicio)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const tipoServicio = await TiposServicioService.getTipoServicio(idTipoServicio);
            if (!tipoServicio) return res.status(404).json({ error: 'Tipo de servicio no encontrado.' });
            
            res.status(200).json(tipoServicio);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getTiposServicio(req, res) {
        try {
            const tiposServicio = await TiposServicioService.getTiposServicio();
            res.status(200).json(tiposServicio);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createTipoServicio(req, res) {
        try {
            const data = req.body;
            if (!data.nombre) {
                 return res.status(400).json({ error: 'Falta campo obligatorio: nombre.' });
            }
            
            const nuevoTipoServicio = await TiposServicioService.createTipoServicio(data);
            res.status(201).json(nuevoTipoServicio); 
        } catch (error) {
            if (error.message.includes('violación de unicidad')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateTipoServicio(req, res) {
        try {
            const idTipoServicio = parseInt(req.params.idTipoServicio);
            if (isNaN(idTipoServicio)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const tipoServicioActualizado = await TiposServicioService.updateTipoServicio(idTipoServicio, data);

            res.status(200).json(tipoServicioActualizado);
        } catch (error) {
            if (error.message.includes('Tipo de servicio no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('violación de unicidad')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteTipoServicio(req, res) {
        try {
            const idTipoServicio = parseInt(req.params.idTipoServicio);
            if (isNaN(idTipoServicio)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const tipoServicioEliminado = await TiposServicioService.deleteTipoServicio(idTipoServicio);
            res.status(200).json({ message: 'Tipo de servicio eliminado con éxito.', data: tipoServicioEliminado }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Tipo de servicio no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = TiposServicioController;