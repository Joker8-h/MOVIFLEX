const ContactosEmergenciaService = require('../service/ContactosEmergencia.service');

const ContactosEmergenciaController = {
    async getContacto(req, res) {
        try {
            const idContacto = parseInt(req.params.idContacto);
            if (isNaN(idContacto)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const contacto = await ContactosEmergenciaService.getContacto(idContacto);
            if (!contacto) return res.status(404).json({ error: 'Contacto de emergencia no encontrado.' });
            
            res.status(200).json(contacto);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getContactos(req, res) {
        try {
            const contactos = await ContactosEmergenciaService.getContactos();
            res.status(200).json(contactos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createContacto(req, res) {
        try {
            const data = req.body;
            if (!data.clienteId || !data.nombreContacto || !data.telefono) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: clienteId, nombreContacto, telefono.' });
            }
            
            const nuevoContacto = await ContactosEmergenciaService.createContacto(data);
            res.status(201).json(nuevoContacto); 
        } catch (error) {
            if (error.message.includes('Error de conexión')) {
                return res.status(400).json({ error: error.message });
            }
            if (error.message.includes('nombre y el teléfono')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateContacto(req, res) {
        try {
            const idContacto = parseInt(req.params.idContacto);
            if (isNaN(idContacto)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const contactoActualizado = await ContactosEmergenciaService.updateContacto(idContacto, data);

            res.status(200).json(contactoActualizado);
        } catch (error) {
            if (error.message.includes('Contacto de emergencia no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('ID de cliente no válido')) {
                return res.status(400).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteContacto(req, res) {
        try {
            const idContacto = parseInt(req.params.idContacto);
            if (isNaN(idContacto)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const contactoEliminado = await ContactosEmergenciaService.deleteContacto(idContacto);
            res.status(200).json({ message: 'Contacto de emergencia eliminado con éxito.', data: contactoEliminado }); 
        } catch (error) {
            if (error.message.includes('Contacto de emergencia no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ContactosEmergenciaController;