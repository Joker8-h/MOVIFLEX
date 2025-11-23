const ConfiguracionSeguridadService = require('../service/ConfiguracionSeguridad.service');

const ConfiguracionSeguridadController = {
    async getConfiguracion(req, res) {
        try {
            const idConfiguracion = parseInt(req.params.idConfiguracion);
            if (isNaN(idConfiguracion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const configuracion = await ConfiguracionSeguridadService.getConfiguracion(idConfiguracion);
            if (!configuracion) return res.status(404).json({ error: 'Configuración de seguridad no encontrada.' });
            
            res.status(200).json(configuracion);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getConfiguraciones(req, res) {
        try {
            const configuraciones = await ConfiguracionSeguridadService.getConfiguraciones();
            res.status(200).json(configuraciones);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createConfiguracion(req, res) {
        try {
            const data = req.body;
            if (!data.clienteId) {
                 return res.status(400).json({ error: 'Falta campo obligatorio: clienteId.' });
            }
            
            const nuevaConfiguracion = await ConfiguracionSeguridadService.createConfiguracion(data);
            res.status(201).json(nuevaConfiguracion); 
        } catch (error) {
            if (error.message.includes('El cliente ya tiene una configuración') || error.message.includes('Error de conexión')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updateConfiguracion(req, res) {
        try {
            const idConfiguracion = parseInt(req.params.idConfiguracion);
            if (isNaN(idConfiguracion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
           
            delete data.clienteId; 

            const configuracionActualizada = await ConfiguracionSeguridadService.updateConfiguracion(idConfiguracion, data);

            res.status(200).json(configuracionActualizada);
        } catch (error) {
            if (error.message.includes('Configuración de seguridad no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deleteConfiguracion(req, res) {
        try {
            const idConfiguracion = parseInt(req.params.idConfiguracion);
            if (isNaN(idConfiguracion)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const configuracionEliminada = await ConfiguracionSeguridadService.deleteConfiguracion(idConfiguracion);
            res.status(200).json({ message: 'Configuración de seguridad eliminada con éxito.', data: configuracionEliminada }); 
        } catch (error) {
            if (error.message.includes('Configuración de seguridad no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = ConfiguracionSeguridadController;