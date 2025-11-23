const express = require('express');
const router = express.Router();
const NotificacionesAutoridadesController = require('../Controller/NotificacionesAutoridades.controller.js');

router.get('/', NotificacionesAutoridadesController.getNotificaciones);
router.get('/:idNotificacion', NotificacionesAutoridadesController.getNotificacion);
router.post('/', NotificacionesAutoridadesController.createNotificacion);
router.put('/:idNotificacion', NotificacionesAutoridadesController.updateNotificacion);
router.delete('/:idNotificacion', NotificacionesAutoridadesController.deleteNotificacion);

module.exports = router;