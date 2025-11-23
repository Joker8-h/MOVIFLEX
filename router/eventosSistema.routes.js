const express = require('express');
const router = express.Router();
const EventosSistemaController = require('../Controller/EventosSistema.controller.js');

router.get('/', EventosSistemaController.getEventos);
router.get('/:idEvento', EventosSistemaController.getEvento);
router.post('/', EventosSistemaController.createEvento);

router.delete('/:idEvento', EventosSistemaController.deleteEvento);

module.exports = router;