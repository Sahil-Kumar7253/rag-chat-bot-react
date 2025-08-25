const express = require('express');

function createChatRouter(chatController) {
    const router = express.Router();

    router.post('/chat', chatController.chatController);

    return router;
}

module.exports = { createChatRouter };