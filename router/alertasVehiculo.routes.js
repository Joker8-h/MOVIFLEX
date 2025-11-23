const express = require('express');
const router = express.Router();
const AlertasVehiculoController = require('../Controller/AlertasVehiculo.controller.js');

router.get('/', AlertasVehiculoController.getAlertas);
router.get('/:idAlerta', AlertasVehiculoController.getAlerta);
router.post('/', AlertasVehiculoController.createAlerta);
router.put('/:idAlerta', AlertasVehiculoController.updateAlerta);
router.delete('/:idAlerta', AlertasVehiculoController.deleteAlerta);

module.exports = router;