const mongoose = require('mongoose');

const userMemorySchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      default: 'default-user',
      unique: true,
      index: true,
    },
    profile: {
      name: { type: String, default: '' },
      role: { type: String, default: '' },
      experience: { type: String, default: '' },
    },
    preferences: {
      type: [String],
      default: [],
    },
    pastConversations: [
      {
        summary: { type: String, default: '' },
        tags: { type: [String], default: [] },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    projects: [
      {
        name: { type: String, default: '' },
        description: { type: String, default: '' },
        stack: { type: [String], default: [] },
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model('UserMemory', userMemorySchema);
