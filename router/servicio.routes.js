const express = require('express');
const router = express.Router();
const ServicioController = require('../Controller/Servicio.controller.js');

router.get('/', ServicioController.getServicios);
router.get('/:idServicio', ServicioController.getServicio);
router.post('/', ServicioController.createServicio);
router.put('/:idServicio', ServicioController.updateServicio);
router.delete('/:idServicio', ServicioController.deleteServicio);

module.exports = router;