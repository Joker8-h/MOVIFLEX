const express = require('express');
const router = express.Router();
const ConductorController = require('../Controller/Conductor.controller.js');

router.get('/', ConductorController.getConductores);
router.get('/:idConductor', ConductorController.getConductor);
router.post('/', ConductorController.createConductor);
router.put('/:idConductor', ConductorController.updateConductor);
router.delete('/:idConductor', ConductorController.deleteConductor);

module.exports = router;