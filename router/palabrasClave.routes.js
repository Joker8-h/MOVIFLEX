const express = require('express');
const router = express.Router();
const PalabrasClaveController = require('../Controller/PalabrasClave.controller.js');

router.get('/', PalabrasClaveController.getPalabrasClave);
router.get('/:idPalabra', PalabrasClaveController.getPalabraClave);
router.post('/', PalabrasClaveController.createPalabraClave);
router.put('/:idPalabra', PalabrasClaveController.updatePalabraClave);
router.delete('/:idPalabra', PalabrasClaveController.deletePalabraClave);

module.exports = router;