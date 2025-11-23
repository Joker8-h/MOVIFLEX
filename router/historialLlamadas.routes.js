const express = require('express');
const router = express.Router();
const HistorialLlamadasController = require('../Controller/HistorialLlamadas.controller.js');

router.get('/', HistorialLlamadasController.getHistorias);
router.get('/:idLlamada', HistorialLlamadasController.getHistorial);
router.post('/', HistorialLlamadasController.createHistorial);
router.put('/:idLlamada', HistorialLlamadasController.updateHistorial);
router.delete('/:idLlamada', HistorialLlamadasController.deleteHistorial);

module.exports = router;