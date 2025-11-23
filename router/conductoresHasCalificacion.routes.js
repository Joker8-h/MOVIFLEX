const express = require('express');
const router = express.Router();
const ConductoresHasCalificacionController = require('../Controller/ConductoresHasCalificacion.controller.js');

router.get('/', ConductoresHasCalificacionController.getAsociaciones);
router.get('/:id', ConductoresHasCalificacionController.getAsociacion);
router.post('/', ConductoresHasCalificacionController.createAsociacion);

router.delete('/:id', ConductoresHasCalificacionController.deleteAsociacion);

module.exports = router;