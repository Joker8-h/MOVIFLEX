const express = require('express');
const router = express.Router();
const CancelacionController = require('../Controller/Cancelacion.controller.js');

router.get('/', CancelacionController.getCancelaciones);
router.get('/:idCancelacion', CancelacionController.getCancelacion);
router.post('/', CancelacionController.createCancelacion);
router.put('/:idCancelacion', CancelacionController.updateCancelacion);
router.delete('/:idCancelacion', CancelacionController.deleteCancelacion);

module.exports = router;