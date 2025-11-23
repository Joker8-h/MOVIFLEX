const express = require('express');
const router = express.Router();
const PagoController = require('../Controller/Pago.controller.js');

router.get('/', PagoController.getPagos);
router.get('/:idPago', PagoController.getPago);
router.post('/', PagoController.createPago);
router.put('/:idPago', PagoController.updatePago);
router.delete('/:idPago', PagoController.deletePago);

module.exports = router;