const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const RolService = {
    async getRol(idRol) {
        try {
            const rol = await prisma.roles.findUnique({
                where: { idRol: parseInt(idRol) },
                include: {
                    usuarios: {
                        include: {
                            usuarioSistema: {
                                select: { idUsuario: true, nombreUsuario: true, email: true }
                            }
                        }
                    },
                    // Incluyendo relaciones N:M con Clientes y Conductores
                    clientes: true,
                    conductores: true
                }
            });
            return rol;
        } catch (error) {
            throw new Error(`Error al obtener el rol: ${error.message}`);
        }
    },

    async getRoles() {
        try {
            const roles = await prisma.roles.findMany();
            return roles;
        } catch (error) {
            throw new Error(`Error al obtener los roles: ${error.message}`);
        }
    },

    async createRol(data) {
        try {
            const nuevoRol = await prisma.roles.create({
                data: data,
            });
            return nuevoRol;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('El nombre del rol ya existe (violación de unicidad).');
            }
            throw new Error(`Error al crear el rol: ${error.message}`);
        }
    },

    async updateRol(idRol, data) {
        try {
            const rolActualizado = await prisma.roles.update({
                where: { idRol: parseInt(idRol) },
                data: data,
            });
            return rolActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Rol no encontrado.');
            }
            if (error.code === 'P2002') {
                 throw new Error('El nombre del rol ya existe (violación de unicidad).');
            }
            throw new Error(`Error al actualizar el rol: ${error.message}`);
        }
    },

    async deleteRol(idRol) {
        try {
            const id = parseInt(idRol);
            
            await prisma.rolesUsuarios.deleteMany({ where: { idRol: id } });
            await prisma.rolesClientes.deleteMany({ where: { idRol: id } });
            await prisma.rolesConductores.deleteMany({ where: { idRol: id } });

            const rolEliminado = await prisma.roles.delete({
                where: { idRol: id },
            });
            return rolEliminado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Rol no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el rol: ${error.message}`);
        }
    }
};

module.exports = RolService;