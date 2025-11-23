const express = require('express');
const router = express.Router();
const BitacoraSoporteController = require('../Controller/BitacoraSoporte.controller.js');

router.get('/', BitacoraSoporteController.getBitacoras);
router.get('/:idBitacora', BitacoraSoporteController.getBitacora);
router.post('/', BitacoraSoporteController.createBitacora);
router.put('/:idBitacora', BitacoraSoporteController.updateBitacora);
router.delete('/:idBitacora', BitacoraSoporteController.deleteBitacora);

module.exports = router;