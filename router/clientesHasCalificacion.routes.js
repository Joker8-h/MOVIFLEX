
const express = require('express');
const router = express.Router();
const ClientesHasCalificacionController = require('../Controller/ClientesHasCalificacion.controller.js');



router.get('/', ClientesHasCalificacionController.getAsociaciones);
router.get('/:id', ClientesHasCalificacionController.getAsociacion);
router.post('/', ClientesHasCalificacionController.createAsociacion);

router.delete('/:id', ClientesHasCalificacionController.deleteAsociacion);

module.exports = router;