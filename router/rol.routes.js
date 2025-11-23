const express = require('express');
const router = express.Router();
const RolController = require('../Controller/Rol.controller.js');

router.get('/', RolController.getRoles);
router.get('/:idRol', RolController.getRol);
router.post('/', RolController.createRol);
router.put('/:idRol', RolController.updateRol);
router.delete('/:idRol', RolController.deleteRol);

module.exports = router;