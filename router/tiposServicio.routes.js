const express = require('express');
const router = express.Router();
const TiposServicioController = require('../Controller/TiposServicio.controller.js');

router.get('/', TiposServicioController.getTiposServicio);
router.get('/:idTipoServicio', TiposServicioController.getTipoServicio);
router.post('/', TiposServicioController.createTipoServicio);
router.put('/:idTipoServicio', TiposServicioController.updateTipoServicio);
router.delete('/:idTipoServicio', TiposServicioController.deleteTipoServicio);

module.exports = router;