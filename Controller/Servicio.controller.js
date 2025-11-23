const ServicioService = require('../service/Servicio.service');

const ServicioController = {
    async getServicio(req, res) {
        try {
            const idServicio = parseInt(req.params.idServicio);
            if (isNaN(idServicio)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const servicio = await ServicioService.getServicio(idServicio);

            if (!servicio) return res.status(404).json({ error: 'Servicio no encontrado.' });
            res.status(200).json(servicio);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getServicios(req, res) {
        try {
            const servicios = await ServicioService.getServicios();
            res.status(200).json(servicios);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createServicio(req, res) {
        try {
            const data = req.body;
            // Validación de IDs de relación obligatorios
            if (!data.clienteId || !data.conductorId || !data.vehiculoId || !data.origen || !data.destino) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: origen, destino, clienteId, conductorId, vehiculoId.' });
            }
            const nuevoServicio = await ServicioService.createServicio(data);
            res.status(201).json(nuevoServicio); 
        } catch (error) {
            if (error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateServicio(req, res) {
        try {
            const idServicio = parseInt(req.params.idServicio);
            if (isNaN(idServicio)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const servicioActualizado = await ServicioService.updateServicio(idServicio, data);

            res.status(200).json(servicioActualizado);
        } catch (error) {
            if (error.message.includes('Servicio no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteServicio(req, res) {
        try {
            const idServicio = parseInt(req.params.idServicio);
            if (isNaN(idServicio)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const servicioEliminado = await ServicioService.deleteServicio(idServicio);
            res.status(200).json({ message: 'Servicio eliminado con éxito.', data: servicioEliminado }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ServicioController;