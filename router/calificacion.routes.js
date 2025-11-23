const express = require('express');
const router = express.Router();
const CalificacionController = require('../Controller/Calificacion.controller.js');

router.get('/', CalificacionController.getCalificaciones);
router.get('/:idCalificacion', CalificacionController.getCalificacion);
router.post('/', CalificacionController.createCalificacion);
router.put('/:idCalificacion', CalificacionController.updateCalificacion);
router.delete('/:idCalificacion', CalificacionController.deleteCalificacion);

module.exports = router;