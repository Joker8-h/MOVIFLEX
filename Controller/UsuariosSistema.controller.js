const UsuariosSistemaService = require('../service/UsuariosSistema.service');

const UsuariosSistemaController = {
    async getUsuario(req, res) {
        try {
            const idUsuario = parseInt(req.params.idUsuario);
            if (isNaN(idUsuario)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const usuario = await UsuariosSistemaService.getUsuario(idUsuario);
            if (!usuario) return res.status(404).json({ error: 'Usuario del sistema no encontrado.' });
            
            res.status(200).json(usuario);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getUsuarios(req, res) {
        try {
            const usuarios = await UsuariosSistemaService.getUsuarios();
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createUsuario(req, res) {
        try {
            const data = req.body;
            if (!data.nombreUsuario || !data.email || !data.contrasenia || !data.nombres) {
                 return res.status(400).json({ error: 'Faltan campos obligatorios: nombreUsuario, email, contrasenia, nombres.' });
            }
            
            const nuevoUsuario = await UsuariosSistemaService.createUsuario(data);
            res.status(201).json(nuevoUsuario); 
        } catch (error) {
            if (error.message.includes('violación de unicidad') || error.message.includes('ID de roles no son válidos')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateUsuario(req, res) {
        try {
            const idUsuario = parseInt(req.params.idUsuario);
            if (isNaN(idUsuario)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const usuarioActualizado = await UsuariosSistemaService.updateUsuario(idUsuario, data);

            res.status(200).json(usuarioActualizado);
        } catch (error) {
            if (error.message.includes('Usuario del sistema no encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteUsuario(req, res) {
        try {
            const idUsuario = parseInt(req.params.idUsuario);
            if (isNaN(idUsuario)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const usuarioEliminado = await UsuariosSistemaService.deleteUsuario(idUsuario);
            res.status(200).json({ message: 'Usuario del sistema eliminado con éxito.', data: usuarioEliminado }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Usuario del sistema no encontrado')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = UsuariosSistemaController;