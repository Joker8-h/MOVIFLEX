const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const PalabrasClaveService = {
    async getPalabraClave(idPalabra) {
        try {
            const palabra = await prisma.palabrasClave.findUnique({
                where: { idPalabra: parseInt(idPalabra) },
            
                include: { deteccionIA: true }
            });
            return palabra;
        } catch (error) {
            throw new Error(`Error al obtener la palabra clave: ${error.message}`);
        }
    },

    async getPalabrasClave() {
        try {
            const palabras = await prisma.palabrasClave.findMany();
            return palabras;
        } catch (error) {
            throw new Error(`Error al obtener las palabras clave: ${error.message}`);
        }
    },

    async createPalabraClave(data) {
        try {
            const nuevaPalabra = await prisma.palabrasClave.create({
                data: {
                    palabra: data.palabra,
                    categoria: data.categoria, // Ejemplo: 'Seguridad', 'Violencia', 'Filtro'
                },
            });
            return nuevaPalabra;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('La palabra clave ya existe (violación de unicidad).');
            }
            throw new Error(`Error al crear la palabra clave: ${error.message}`);
        }
    },

    async updatePalabraClave(idPalabra, data) {
        try {
            const palabraActualizada = await prisma.palabrasClave.update({
                where: { idPalabra: parseInt(idPalabra) },
                data: data,
            });
            return palabraActualizada;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Palabra clave no encontrada.');
            }
            if (error.code === 'P2002') {
                 throw new Error('La palabra clave ya existe (violación de unicidad).');
            }
            throw new Error(`Error al actualizar la palabra clave: ${error.message}`);
        }
    },

    async deletePalabraClave(idPalabra) {
        try {
            const palabraEliminada = await prisma.palabrasClave.delete({
                where: { idPalabra: parseInt(idPalabra) },
            });
            return palabraEliminada;
        } catch (error) {
             if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar la palabra clave porque está asociada a registros de DeteccionIA.');
            }
            if (error.code === 'P2025') {
                throw new Error('Palabra clave no encontrada para eliminar.');
            }
            throw new Error(`Error al eliminar la palabra clave: ${error.message}`);
        }
    }
};

module.exports = PalabrasClaveService;