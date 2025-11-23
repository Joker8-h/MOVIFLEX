const express = require('express');
const router = express.Router();
const ConfiguracionSeguridadController = require('../Controller/ConfiguracionSeguridad.controller.js');

router.get('/', ConfiguracionSeguridadController.getConfiguraciones);
router.get('/:idConfiguracion', ConfiguracionSeguridadController.getConfiguracion);
router.post('/', ConfiguracionSeguridadController.createConfiguracion);
router.put('/:idConfiguracion', ConfiguracionSeguridadController.updateConfiguracion);
router.delete('/:idConfiguracion', ConfiguracionSeguridadController.deleteConfiguracion);

module.exports = router;