const ChatHistory = require('../models/ChatHistory');
const UserMemory = require('../models/UserMemory');
const { generateWithOllama } = require('../services/ollamaService');
const {
  getRelevantMemory,
  formatRecentHistory,
  buildClonePrompt,
} = require('../services/retrievalService');
const { buildMemoryUpdateFromMessage } = require('../services/memoryExtractionService');

async function postChat(req, res, next) {
  try {
    const { message, userId = 'default-user' } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'message is required and must be a string.' });
    }

    const extractedUpdates = buildMemoryUpdateFromMessage(message);
    if (extractedUpdates) {
      const updateOps = {};

      if (Object.keys(extractedUpdates.setProfile).length > 0) {
        updateOps.$set = {};
        for (const [key, value] of Object.entries(extractedUpdates.setProfile)) {
          updateOps.$set[`profile.${key}`] = value;
        }
      }

      if (extractedUpdates.addPreferences.length > 0) {
        updateOps.$addToSet = {
          preferences: { $each: extractedUpdates.addPreferences },
        };
      }

      await UserMemory.findOneAndUpdate(
        { userId },
        updateOps,
        { upsert: true, setDefaultsOnInsert: true, returnDocument: 'after' },
      );
    }

    const memory = await UserMemory.findOne({ userId });
    const retrievedMemory = getRelevantMemory(memory, message);

    const recentHistory = await ChatHistory.find({ userId })
      .sort({ createdAt: -1 })
      .limit(6)
      .select('userMessage aiResponse -_id')
      .lean();

    const orderedRecentHistory = recentHistory.reverse();
    const recentConversation = formatRecentHistory(orderedRecentHistory);
    const prompt = buildClonePrompt(retrievedMemory, recentConversation, message);

    const aiResponse = await generateWithOllama(prompt);

    await ChatHistory.create({
      userId,
      userMessage: message,
      aiResponse,
      retrievedMemory,
      prompt,
      model: process.env.OLLAMA_MODEL || 'gemma:2b',
    });

    return res.json({ response: aiResponse });
  } catch (error) {
    return next(error);
  }
}

async function getHistory(req, res, next) {
  try {
    const { userId = 'default-user' } = req.query;

    const history = await ChatHistory.find({ userId })
      .sort({ createdAt: 1 })
      .select('userMessage aiResponse createdAt -_id');

    return res.json({ history });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  postChat,
  getHistory,
};
