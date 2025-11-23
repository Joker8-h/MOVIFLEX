const express = require('express');
const router = express.Router();
const ContactosEmergenciaController = require('../Controller/ContactosEmergencia.controller.js');

router.get('/', ContactosEmergenciaController.getContactos);
router.get('/:idContacto', ContactosEmergenciaController.getContacto);
router.post('/', ContactosEmergenciaController.createContacto);
router.put('/:idContacto', ContactosEmergenciaController.updateContacto);
router.delete('/:idContacto', ContactosEmergenciaController.deleteContacto);

module.exports = router;