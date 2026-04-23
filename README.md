# AI Digital Clone (Full Stack)

A full-stack AI digital clone app using:

- Backend: Node.js + Express + Mongoose
- Frontend: React (Vite) + Tailwind CSS
- Database: MongoDB
- LLM: Local Ollama (`gemma:2b`)
- HTTP client: Axios

## Project Structure

- backend/
  - controllers/
  - routes/
  - services/
  - models/
  - config/
- frontend/
  - src/components/
  - src/pages/
  - src/services/

## Features

- ChatGPT-style chat UI
- Local Ollama integration (`/api/generate`)
- Memory system with `UserMemory` and `ChatHistory`
- Basic keyword retrieval (RAG-like prompt injection)
- Endpoints:
  - `POST /api/chat`
  - `GET /api/history`
  - `POST /api/memory`
  - `GET /api/memory`
- Typing indicator in chat

## Prerequisites

- Node.js 18+
- MongoDB running locally (or reachable URI)
- Ollama running locally with `gemma:2b`

## Ollama Setup

```bash
ollama pull gemma:2b
ollama serve
```

## Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## API Examples

### Save memory

```http
POST /api/memory
Content-Type: application/json

{
  "profile": {
    "name": "Aman",
    "role": "Full-stack developer",
    "experience": "Builds practical AI apps"
  },
  "preferences": ["clean architecture", "fast iteration"],
  "projects": [
    {
      "name": "AI Clone",
      "description": "Local-first assistant",
      "stack": ["React", "Express", "MongoDB"]
    }
  ]
}
```

### Chat

```http
POST /api/chat
Content-Type: application/json

{
  "message": "How should I design a scalable API?"
}
```

### History

```http
GET /api/history
```
