
const express = require('express');
const router = express.Router();
const ClienteController = require('../Controller/Cliente.controller.js');

router.get('/', ClienteController.getClientes);

router.get('/:idCliente', ClienteController.getCliente);

router.post('/', ClienteController.createCliente);

router.put('/:idCliente', ClienteController.updateCliente);

router.delete('/:idCliente', ClienteController.deleteCliente);

module.exports = router;