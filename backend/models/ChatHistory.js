const mongoose = require('mongoose');

const chatHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      default: 'default-user',
      index: true,
    },
    userMessage: {
      type: String,
      required: true,
    },
    aiResponse: {
      type: String,
      required: true,
    },
    retrievedMemory: {
      type: String,
      default: '',
    },
    prompt: {
      type: String,
      default: '',
    },
    model: {
      type: String,
      default: 'gemma:2b',
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model('ChatHistory', chatHistorySchema);
