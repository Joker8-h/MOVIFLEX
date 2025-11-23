const express = require('express');
const router = express.Router();
const UsuariosSistemaController = require('../Controller/UsuariosSistema.controller.js');

router.get('/', UsuariosSistemaController.getUsuarios);
router.get('/:idUsuario', UsuariosSistemaController.getUsuario);
router.post('/', UsuariosSistemaController.createUsuario);
router.put('/:idUsuario', UsuariosSistemaController.updateUsuario);
router.delete('/:idUsuario', UsuariosSistemaController.deleteUsuario);

module.exports = router;