const RolService = require('../service/Rol.service');

const RolController = {
    async getRol(req, res) {
        try {
            const idRol = parseInt(req.params.idRol);
            if (isNaN(idRol)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const rol = await RolService.getRol(idRol);
            if (!rol) return res.status(404).json({ error: 'Rol no encontrado.' });
            
            res.status(200).json(rol);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getRoles(req, res) {
        try {
            const roles = await RolService.getRoles();
            res.status(200).json(roles);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createRol(req, res) {
        try {
            const data = req.body;
            if (!data.nombre || !data.descripcion) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: nombre, descripcion.' });
            }
            
            const nuevoRol = await RolService.createRol(data);
            res.status(201).json(nuevoRol); 
        } catch (error) {
            if (error.message.includes('El nombre del rol ya existe')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateRol(req, res) {
        try {
            const idRol = parseInt(req.params.idRol);
            if (isNaN(idRol)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const rolActualizado = await RolService.updateRol(idRol, data);

            res.status(200).json(rolActualizado);
        } catch (error) {
            if (error.message.includes('Rol no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('El nombre del rol ya existe')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteRol(req, res) {
        try {
            const idRol = parseInt(req.params.idRol);
            if (isNaN(idRol)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const rolEliminado = await RolService.deleteRol(idRol);
            res.status(200).json({ message: 'Rol eliminado con éxito.', data: rolEliminado }); 
        } catch (error) {
            if (error.message.includes('Rol no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = RolController;