function normalizeWhitespace(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

function extractName(message) {
  const match = message.match(/\bmy\s+name\s+is\s+([a-zA-Z][a-zA-Z\s'-]{1,40})\b/i);
  if (!match) return '';

  const raw = normalizeWhitespace(match[1]);
  return raw
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function extractUrlValue(message, label) {
  const regex = new RegExp(`\\b${label}\\s*(?:url)?\\s*[:=]\\s*(https?:\\/\\/[^\\s]+|[a-zA-Z0-9.-]+\\/[a-zA-Z0-9._/-]+)`, 'i');
  const match = message.match(regex);
  if (!match) return '';
  return normalizeWhitespace(match[1]);
}

function buildMemoryUpdateFromMessage(message) {
  const updates = {
    setProfile: {},
    addPreferences: [],
  };

  const name = extractName(message);
  if (name) {
    updates.setProfile.name = name;
  }

  const github = extractUrlValue(message, 'github');
  if (github) {
    updates.addPreferences.push(`github: ${github}`);
  }

  const linkedin = extractUrlValue(message, 'linkedin');
  if (linkedin) {
    updates.addPreferences.push(`linkedin: ${linkedin}`);
  }

  const hasChanges = Object.keys(updates.setProfile).length > 0 || updates.addPreferences.length > 0;
  return hasChanges ? updates : null;
}

module.exports = {
  buildMemoryUpdateFromMessage,
};
