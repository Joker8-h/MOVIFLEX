const express = require('express');
const router = express.Router();
const EmergenciaController = require('../Controller/Emergencia.controller.js');

router.get('/', EmergenciaController.getEmergencias);
router.get('/:idEmergencia', EmergenciaController.getEmergencia);
router.post('/', EmergenciaController.createEmergencia);
router.put('/:idEmergencia', EmergenciaController.updateEmergencia);
router.delete('/:idEmergencia', EmergenciaController.deleteEmergencia);

module.exports = router;