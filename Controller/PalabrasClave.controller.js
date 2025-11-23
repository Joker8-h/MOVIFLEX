const PalabrasClaveService = require('../service/PalabrasClave.service');

const PalabrasClaveController = {
    async getPalabraClave(req, res) {
        try {
            const idPalabra = parseInt(req.params.idPalabra);
            if (isNaN(idPalabra)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const palabra = await PalabrasClaveService.getPalabraClave(idPalabra);
            if (!palabra) return res.status(404).json({ error: 'Palabra clave no encontrada.' });
            
            res.status(200).json(palabra);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async getPalabrasClave(req, res) {
        try {
            const palabras = await PalabrasClaveService.getPalabrasClave();
            res.status(200).json(palabras);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async createPalabraClave(req, res) {
        try {
            const data = req.body;
            if (!data.palabra) {
                 return res.status(400).json({ error: 'Falta campo obligatorio: palabra.' });
            }
            
            const nuevaPalabra = await PalabrasClaveService.createPalabraClave(data);
            res.status(201).json(nuevaPalabra); 
        } catch (error) {
            if (error.message.includes('violación de unicidad')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async updatePalabraClave(req, res) {
        try {
            const idPalabra = parseInt(req.params.idPalabra);
            if (isNaN(idPalabra)) return res.status(400).json({ error: 'ID debe ser un número válido.' });

            const data = req.body;
            const palabraActualizada = await PalabrasClaveService.updatePalabraClave(idPalabra, data);

            res.status(200).json(palabraActualizada);
        } catch (error) {
            if (error.message.includes('Palabra clave no encontrada')) {
                return res.status(404).json({ error: error.message });
            }
            if (error.message.includes('violación de unicidad')) {
                return res.status(409).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    },

    async deletePalabraClave(req, res) {
        try {
            const idPalabra = parseInt(req.params.idPalabra);
            if (isNaN(idPalabra)) return res.status(400).json({ error: 'ID debe ser un número válido.' });
            
            const palabraEliminada = await PalabrasClaveService.deletePalabraClave(idPalabra);
            res.status(200).json({ message: 'Palabra clave eliminada con éxito.', data: palabraEliminada }); 
        } catch (error) {
            if (error.message.includes('No se puede eliminar')) {
                 return res.status(409).json({ error: error.message });
            }
            if (error.message.includes('Palabra clave no encontrada')) {
                 return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = PalabrasClaveController;