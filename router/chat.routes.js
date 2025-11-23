const express = require('express');
const router = express.Router();
const ChatController = require('../Controller/Chat.controller.js');

router.get('/', ChatController.getChats);
router.get('/:idChat', ChatController.getChat);
router.post('/', ChatController.createChat);
router.put('/:idChat', ChatController.updateChat);
router.delete('/:idChat', ChatController.deleteChat);

module.exports = router;