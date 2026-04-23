const UserMemory = require('../models/UserMemory');

function toStringArray(input) {
  if (!Array.isArray(input)) return [];
  return input.map((item) => String(item).trim()).filter(Boolean);
}

async function upsertMemory(req, res, next) {
  try {
    const {
      userId = 'default-user',
      profile = {},
      preferences = [],
      projects = [],
      pastConversations,
    } = req.body;

    const payload = {
      profile: {
        name: profile.name || '',
        role: profile.role || '',
        experience: profile.experience || '',
      },
      preferences: toStringArray(preferences),
      projects: Array.isArray(projects)
        ? projects.map((project) => ({
            name: String(project.name || '').trim(),
            description: String(project.description || '').trim(),
            stack: toStringArray(project.stack),
          }))
        : [],
    };

    if (Array.isArray(pastConversations)) {
      payload.pastConversations = pastConversations.map((entry) => ({
        summary: String(entry.summary || '').trim(),
        tags: toStringArray(entry.tags),
        createdAt: entry.createdAt || new Date(),
      }));
    }

    const memory = await UserMemory.findOneAndUpdate(
      { userId },
      { $set: payload },
      { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true },
    );

    return res.json({ memory });
  } catch (error) {
    return next(error);
  }
}

async function getMemory(req, res, next) {
  try {
    const { userId = 'default-user' } = req.query;
    const memory = await UserMemory.findOne({ userId }).select('-_id -__v');

    if (!memory) {
      return res.json({
        memory: {
          userId,
          profile: { name: '', role: '', experience: '' },
          preferences: [],
          projects: [],
          pastConversations: [],
        },
      });
    }

    return res.json({ memory });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  upsertMemory,
  getMemory,
};
