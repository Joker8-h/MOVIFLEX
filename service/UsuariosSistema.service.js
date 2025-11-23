const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const UsuariosSistemaService = {
    async getUsuario(idUsuario) {
        try {
            const usuario = await prisma.usuariosSistema.findUnique({
                where: { idUsuario: parseInt(idUsuario) },
                include: {
                    roles: {
                        include: {
                            rol: true
                        }
                    },
                    bitacoraSoporte: true,
                    historialLlamadas: true,
                }
            });
            return usuario;
        } catch (error) {
            throw new Error(`Error al obtener el usuario del sistema: ${error.message}`);
        }
    },

    async getUsuarios() {
        try {
            const usuarios = await prisma.usuariosSistema.findMany({
                select: { idUsuario: true, nombreUsuario: true, nombres: true, apellidos: true, email: true, estado: true }
            });
            return usuarios;
        } catch (error) {
            throw new Error(`Error al obtener los usuarios del sistema: ${error.message}`);
        }
    },

    async createUsuario(data) {
        try {
            const nuevoUsuario = await prisma.usuariosSistema.create({
                data: {
                    nombreUsuario: data.nombreUsuario,
                    nombres: data.nombres,
                    apellidos: data.apellidos,
                    email: data.email,
                    contrasenia: data.contrasenia,
                    estado: data.estado,
                    // Conexión de la relación N:M a través de RolesUsuarios
                    ...(data.rolIds && data.rolIds.length > 0 && {
                        roles: {
                            create: data.rolIds.map(rolId => ({
                                rol: { connect: { idRol: rolId } }
                            }))
                        }
                    })
                },
                include: { roles: { include: { rol: true } } }
            });
            return nuevoUsuario;
        } catch (error) {
            if (error.code === 'P2002') {
                 throw new Error('El nombre de usuario o email ya están registrados (violación de unicidad).');
            }
            if (error.code === 'P2025' && error.meta.target.includes('rol')) {
                 throw new Error('Uno o más IDs de roles no son válidos.');
            }
            throw new Error(`Error al crear el usuario del sistema: ${error.message}`);
        }
    },

    async updateUsuario(idUsuario, data) {
        try {
            const id = parseInt(idUsuario);
            const { rolIds, ...userData } = data;

            // Lógica para actualizar roles si se envían rolIds
            if (rolIds !== undefined) {
                // Desconectar todos los roles existentes y conectar los nuevos
                await prisma.rolesUsuarios.deleteMany({
                    where: { idUsuario: id }
                });

                if (rolIds.length > 0) {
                    await prisma.usuariosSistema.update({
                        where: { idUsuario: id },
                        data: {
                            roles: {
                                create: rolIds.map(rolId => ({
                                    rol: { connect: { idRol: rolId } }
                                }))
                            }
                        }
                    });
                }
            }

            const usuarioActualizado = await prisma.usuariosSistema.update({
                where: { idUsuario: id },
                data: userData,
                include: { roles: { include: { rol: true } } }
            });
            return usuarioActualizado;
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error('Usuario del sistema no encontrado o ID de relación no válido.');
            }
            throw new Error(`Error al actualizar el usuario del sistema: ${error.message}`);
        }
    },

    async deleteUsuario(idUsuario) {
        try {
            const usuarioEliminado = await prisma.usuariosSistema.delete({
                where: { idUsuario: parseInt(idUsuario) },
            });
            return usuarioEliminado;
        } catch (error) {
            if (error.code === 'P2003') {
                 throw new Error('No se puede eliminar el usuario porque tiene registros relacionados (bitácora, historial de llamadas).');
            }
            if (error.code === 'P2025') {
                throw new Error('Usuario del sistema no encontrado para eliminar.');
            }
            throw new Error(`Error al eliminar el usuario del sistema: ${error.message}`);
        }
    }
};

module.exports = UsuariosSistemaService;