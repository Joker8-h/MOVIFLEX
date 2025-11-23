const AlertasVehiculoService = require('../service/AlertasVehiculo.service');

const AlertasVehiculoController = {
    async getAlerta(req, res) {
        try {
            const idAlerta = parseInt(req.params.idAlerta);
            if (isNaN(idAlerta)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const alerta = await AlertasVehiculoService.getAlerta(idAlerta);
            if (!alerta) return res.status(404).json({ error: 'Alerta de vehículo no encontrada.' });
            
            res.status(200).json(alerta);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getAlertas(req, res) {
        try {
            const alertas = await AlertasVehiculoService.getAlertas();
            res.status(200).json(alertas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createAlerta(req, res) {
        try {
            const data = req.body;
            if (!data.tipoAlerta || !data.vehiculoId) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: tipoAlerta, vehiculoId.' });
            }
            
            const nuevaAlerta = await AlertasVehiculoService.createAlerta(data);
            res.status(201).json(nuevaAlerta); 
        } catch (error) {
            if (error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateAlerta(req, res) {
        try {
            const idAlerta = parseInt(req.params.idAlerta);
            if (isNaN(idAlerta)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const alertaActualizada = await AlertasVehiculoService.updateAlerta(idAlerta, data);

            res.status(200).json(alertaActualizada);
        } catch (error) {
            if (error.message.includes('Alerta no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteAlerta(req, res) {
        try {
            const idAlerta = parseInt(req.params.idAlerta);
            if (isNaN(idAlerta)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const alertaEliminada = await AlertasVehiculoService.deleteAlerta(idAlerta);
            res.status(200).json({ message: 'Alerta de vehículo eliminada con éxito.', data: alertaEliminada }); 
        } catch (error) {
            if (error.message.includes('Alerta no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = AlertasVehiculoController;