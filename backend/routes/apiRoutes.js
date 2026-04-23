const express = require('express');
const { postChat, getHistory } = require('../controllers/chatController');
const { upsertMemory, getMemory } = require('../controllers/memoryController');

const router = express.Router();

router.post('/chat', postChat);
router.get('/history', getHistory);
router.post('/memory', upsertMemory);
router.get('/memory', getMemory);

module.exports = router;
