function normalize(text = '') {
  return String(text).toLowerCase();
}

function tokenize(text = '') {
  return normalize(text)
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

function scoreByOverlap(text, queryTokens) {
  const hay = normalize(text);
  let score = 0;

  for (const token of queryTokens) {
    if (hay.includes(token)) score += 1;
  }

  return score;
}

function stringifyMemory(memoryDoc) {
  if (!memoryDoc) return 'No memory available yet.';

  const profile = memoryDoc.profile || {};
  const preferences = memoryDoc.preferences || [];
  const projects = memoryDoc.projects || [];

  return [
    `Name: ${profile.name || 'Unknown'}`,
    `Role: ${profile.role || 'Unknown'}`,
    `Experience: ${profile.experience || 'Unknown'}`,
    `Preferences: ${preferences.join(', ') || 'None'}`,
    `Projects: ${projects
      .map((project) => {
        const stack = (project.stack || []).join(', ');
        return `${project.name}: ${project.description} (Stack: ${stack || 'n/a'})`;
      })
      .join(' | ') || 'None'}`,
  ].join('\n');
}

function getRelevantMemory(memoryDoc, userInput) {
  if (!memoryDoc) return 'No memory available yet.';

  const queryTokens = tokenize(userInput);
  if (queryTokens.length === 0) return stringifyMemory(memoryDoc);

  const profile = memoryDoc.profile || {};
  const preferences = memoryDoc.preferences || [];
  const projects = memoryDoc.projects || [];
  const pastConversations = memoryDoc.pastConversations || [];

  const scoredItems = [];

  if (profile.name || profile.role || profile.experience) {
    const profileText = `${profile.name || ''} ${profile.role || ''} ${profile.experience || ''}`;
    scoredItems.push({
      kind: 'Profile',
      text: `Profile: ${profileText.trim()}`,
      score: scoreByOverlap(profileText, queryTokens) + 1,
    });
  }

  for (const pref of preferences) {
    scoredItems.push({
      kind: 'Preference',
      text: `Preference: ${pref}`,
      score: scoreByOverlap(pref, queryTokens),
    });
  }

  for (const project of projects) {
    const projectText = `${project.name || ''} ${project.description || ''} ${(project.stack || []).join(' ')}`;
    scoredItems.push({
      kind: 'Project',
      text: `Project: ${project.name} - ${project.description} (Stack: ${(project.stack || []).join(', ') || 'n/a'})`,
      score: scoreByOverlap(projectText, queryTokens),
    });
  }

  for (const convo of pastConversations) {
    const convoText = `${convo.summary || ''} ${(convo.tags || []).join(' ')}`;
    scoredItems.push({
      kind: 'PastConversation',
      text: `Past conversation: ${convo.summary} (Tags: ${(convo.tags || []).join(', ') || 'n/a'})`,
      score: scoreByOverlap(convoText, queryTokens),
    });
  }

  const topItems = scoredItems
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.text);

  if (topItems.length === 0) return stringifyMemory(memoryDoc);
  return topItems.join('\n');
}

function formatRecentHistory(historyEntries) {
  if (!Array.isArray(historyEntries) || historyEntries.length === 0) {
    return 'No recent conversation context.';
  }

  return historyEntries
    .map((entry, index) => {
      return [
        `Turn ${index + 1}:`,
        `User: ${entry.userMessage || ''}`,
        `Assistant: ${entry.aiResponse || ''}`,
      ].join('\n');
    })
    .join('\n\n');
}

function buildClonePrompt(retrievedMemory, recentConversation, input) {
  return [
    'You are a digital clone of the user.',
    '',
    'User context:',
    retrievedMemory,
    '',
    'Recent conversation context:',
    recentConversation,
    '',
    'Instructions:',
    '* Answer like the user',
    '* Be opinionated',
    '* Prefer practical solutions',
    '* If the user shared personal facts in recent turns (name, links, preferences), use them consistently',
    '',
    'User question:',
    input,
  ].join('\n');
}

module.exports = {
  getRelevantMemory,
  formatRecentHistory,
  buildClonePrompt,
};
