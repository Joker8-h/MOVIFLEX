const PagoService = require('../service/Pago.service');

const PagoController = {
    async getPago(req, res) {
        try {
            const idPago = parseInt(req.params.idPago);
            if (isNaN(idPago)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const pago = await PagoService.getPago(idPago);
            if (!pago) return res.status(404).json({ error: 'Pago no encontrado.' });
            
            res.status(200).json(pago);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getPagos(req, res) {
        try {
            const pagos = await PagoService.getPagos();
            res.status(200).json(pagos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createPago(req, res) {
        try {
            const data = req.body;
            if (!data.monto || !data.metodo || !data.servicioId) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: monto, metodo, servicioId.' });
            }
            
            const nuevoPago = await PagoService.createPago(data);
            res.status(201).json(nuevoPago); 
        } catch (error) {
            if (error.message.includes('Método de pago inválido') || error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updatePago(req, res) {
        try {
            const idPago = parseInt(req.params.idPago);
            if (isNaN(idPago)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const pagoActualizado = await PagoService.updatePago(idPago, data);

            res.status(200).json(pagoActualizado);
        } catch (error) {
            if (error.message.includes('Pago no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('Método de pago inválido') || error.message.includes('ID de servicio no válido')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deletePago(req, res) {
        try {
            const idPago = parseInt(req.params.idPago);
            if (isNaN(idPago)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const pagoEliminado = await PagoService.deletePago(idPago);
            res.status(200).json({ message: 'Pago eliminado con éxito.', data: pagoEliminado }); 
        } catch (error) {
            if (error.message.includes('Pago no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = PagoController;