const express = require('express');
const router = express.Router();
const { createOrGetChat } = require('../../controllers/chats/chatController');
const { sendMessage } = require('../../controllers/chats/chatController');
const { getMessages } = require('../../controllers/chats/chatController');
const { getChats } = require('../../controllers/chats/chatController');
const { getUnreadCount } = require('../../controllers/chats/chatController');
const authRecruiter  = require('../../controllers/middleware/authRecruiter');

router.post('/chat/create', authRecruiter, createOrGetChat);
router.post('/chat/send', authRecruiter, sendMessage);
router.get('/chat/messages', authRecruiter, getMessages);
router.get('/chat/list', authRecruiter, getChats);
router.get('/chat/unread', authRecruiter, getUnreadCount);

module.exports = router;
