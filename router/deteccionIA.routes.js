const express = require('express');
const router = express.Router();
const DeteccionIAController = require('../Controller/DeteccionIA.controller.js');

router.get('/', DeteccionIAController.getDetecciones);
router.get('/:idDeteccion', DeteccionIAController.getDeteccion);
router.post('/', DeteccionIAController.createDeteccion);
router.put('/:idDeteccion', DeteccionIAController.updateDeteccion);
router.delete('/:idDeteccion', DeteccionIAController.deleteDeteccion);

module.exports = router;