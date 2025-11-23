const ClienteService = require('../service/Cliente.service');

const ClienteController = {
    async getCliente(req, res) {
        try {
            const idCliente = parseInt(req.params.idCliente);

            if (isNaN(idCliente)) {
                return res.status(400).json({ error: 'El ID del cliente debe ser un número válido.' });
            }

            const cliente = await ClienteService.getCliente(idCliente);

            if (!cliente) {
                return res.status(404).json({ error: 'Cliente no encontrado.' });
            }

            res.status(200).json(cliente);
        } catch (error) {
            res.status(500).json({ error: 'Error interno del servidor al obtener el cliente.' });
        }
    },

    async getClientes(req, res) {
        try {
            const clientes = await ClienteService.getClientes();
            res.status(200).json(clientes);
        } catch (error) {
            res.status(500).json({ error: 'Error interno del servidor al obtener clientes.' });
        }
    },

    async createCliente(req, res) {
        try {
            const clienteData = req.body;
            
            if (!clienteData.email || !clienteData.contrasenia || !clienteData.nombres) {
                 return res.status(400).json({ error: 'Faltan campos requeridos: email, contrasenia y nombres son obligatorios.' });
            }

            const nuevoCliente = await ClienteService.createCliente(clienteData);
            res.status(201).json(nuevoCliente); 
        } catch (error) {
            if (error.message.includes('email ya está registrado')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: 'Error interno del servidor al crear el cliente.' });
        }
    },

    async updateCliente(req, res) {
        try {
            const idCliente = parseInt(req.params.idCliente);
            const clienteData = req.body;

            if (isNaN(idCliente)) {
                return res.status(400).json({ error: 'El ID del cliente debe ser un número válido.' });
            }
            
            const clienteActualizado = await ClienteService.updateCliente(idCliente, clienteData);

            if (!clienteActualizado) {
                 return res.status(404).json({ error: 'Cliente no encontrado para actualizar.' });
            }

            res.status(200).json(clienteActualizado);
        } catch (error) {
            res.status(500).json({ error: 'Error interno del servidor al actualizar el cliente.' });
        }
    },

    async deleteCliente(req, res) {
        try {
            const idCliente = parseInt(req.params.idCliente);

            if (isNaN(idCliente)) {
                return res.status(400).json({ error: 'El ID del cliente debe ser un número válido.' });
            }

            const clienteEliminado = await ClienteService.deleteCliente(idCliente);
            
            res.status(200).json({ message: 'Cliente eliminado con éxito.', data: clienteEliminado }); 

        } catch (error) {
            if (error.message.includes('registros relacionados')) {
                 return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: 'Error interno del servidor al eliminar el cliente.' });
        }
    }
}

module.exports = ClienteController;