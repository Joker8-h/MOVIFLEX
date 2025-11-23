const express = require('express');
const router = express.Router();
const SoporteEmergenciaController = require('../Controller/SoporteEmergencia.controller.js');

router.get('/', SoporteEmergenciaController.getSoportes);
router.get('/:idSoporte', SoporteEmergenciaController.getSoporte);
router.post('/', SoporteEmergenciaController.createSoporte);
router.put('/:idSoporte', SoporteEmergenciaController.updateSoporte);
router.delete('/:idSoporte', SoporteEmergenciaController.deleteSoporte);

module.exports = router;