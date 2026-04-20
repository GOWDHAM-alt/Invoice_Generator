const express = require('express');
const router = express.Router();
const { sendMessage, getMessagesByClient, getAllMessages } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.post('/send', protect, sendMessage);
router.get('/', protect, getAllMessages);
router.get('/:clientId', protect, getMessagesByClient);

module.exports = router;