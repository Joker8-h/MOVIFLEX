const express = require('express');
const router = express.Router();
const VehiculoController = require('../Controller/Vehiculo.controller.js');

router.get('/', VehiculoController.getVehiculos);
router.get('/:idVehiculo', VehiculoController.getVehiculo);
router.post('/', VehiculoController.createVehiculo);
router.put('/:idVehiculo', VehiculoController.updateVehiculo);
router.delete('/:idVehiculo', VehiculoController.deleteVehiculo);

module.exports = router;