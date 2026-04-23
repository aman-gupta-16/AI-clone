const axios = require('axios');

const ollamaClient = axios.create({
  baseURL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
  timeout: 60000,
});

async function generateWithOllama(prompt) {
  const model = process.env.OLLAMA_MODEL || 'gemma:2b';

  const { data } = await ollamaClient.post('/api/generate', {
    model,
    prompt,
    stream: false,
  });

  if (!data || !data.response) {
    throw new Error('No valid response from Ollama API.');
  }

  return data.response;
}

module.exports = {
  generateWithOllama,
};
