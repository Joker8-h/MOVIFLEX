const VehiculoService = require('../service/Vehiculo.service');

const VehiculoController = {
    async getVehiculo(req, res) {
        try {
            const idVehiculo = parseInt(req.params.idVehiculo);
            if (isNaN(idVehiculo)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const vehiculo = await VehiculoService.getVehiculo(idVehiculo);
            if (!vehiculo) return res.status(404).json({ error: 'Vehículo no encontrado.' });
            
            res.status(200).json(vehiculo);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getVehiculos(req, res) {
        try {
            const vehiculos = await VehiculoService.getVehiculos();
            res.status(200).json(vehiculos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createVehiculo(req, res) {
        try {
            const data = req.body;
            if (!data.placa || !data.modelo || !data.marca || !data.conductorId) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: placa, modelo, marca, conductorId.' });
            }
            const nuevoVehiculo = await VehiculoService.createVehiculo(data);
            res.status(201).json(nuevoVehiculo); 
        } catch (error) {
            if (error.message.includes('violación de unicidad') || error.message.includes('conductor asociado no existe')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateVehiculo(req, res) {
        try {
            const idVehiculo = parseInt(req.params.idVehiculo);
            if (isNaN(idVehiculo)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const vehiculoActualizado = await VehiculoService.updateVehiculo(idVehiculo, data);

            res.status(200).json(vehiculoActualizado);
        } catch (error) {
            if (error.message.includes('Vehículo no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteVehiculo(req, res) {
        try {
            const idVehiculo = parseInt(req.params.idVehiculo);
            if (isNaN(idVehiculo)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const vehiculoEliminado = await VehiculoService.deleteVehiculo(idVehiculo);
            res.status(200).json({ message: 'Vehículo eliminado con éxito.', data: vehiculoEliminado }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Vehículo no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = VehiculoController;