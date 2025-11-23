const express = require('express');
const router = express.Router();
const UbicacionEmergenciaController = require('../Controller/UbicacionEmergencia.controller.js');

router.get('/', UbicacionEmergenciaController.getUbicaciones);
router.get('/:idUbicacion', UbicacionEmergenciaController.getUbicacion);
router.post('/', UbicacionEmergenciaController.createUbicacion);
router.put('/:idUbicacion', UbicacionEmergenciaController.updateUbicacion);
router.delete('/:idUbicacion', UbicacionEmergenciaController.deleteUbicacion);

module.exports = router;