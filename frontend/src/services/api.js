import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 30000,
})

export async function sendChatMessage(message) {
  const { data } = await api.post('/chat', { message })
  return data
}

export async function getChatHistory() {
  const { data } = await api.get('/history')
  return data.history || []
}

export async function saveMemory(memoryPayload) {
  const { data } = await api.post('/memory', memoryPayload)
  return data.memory
}

export async function getMemory() {
  const { data } = await api.get('/memory')
  return data.memory
}
