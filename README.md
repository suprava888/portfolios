# Suprava Maharjan — Portfolio

A full-stack portfolio website with an AI-powered chatbot.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | HTML, CSS, Vanilla JS |
| Node Backend | Express.js (serves static files + contact form + proxy) |
| Chat Backend | FastAPI + Python (SSE streaming) |
| AI | Google Gemini 2.0 Flash |

## Project Structure

```
portfolio/
├── server.js                  # Express server + proxy to Python chatbot
├── package.json
├── public/
│   ├── index.html             # Full portfolio UI
│   ├── style.css              # Advanced dark-theme CSS
│   └── app.js                 # Frontend logic + SSE chatbox
└── chatbot_backend/           # Python FastAPI chatbot (pranavdahal/portfolio-chatbot)
    ├── app/
    │   ├── main.py
    │   ├── api/endpoints/     # chat.py, health.py
    │   ├── core/config.py     # Pydantic settings
    │   ├── data/custom_qna.py # Custom Q&A for Suprava
    │   ├── schemas/chat.py
    │   └── services/          # gemini.py, qna.py
    └── .env.example
```

## Features

- 🎨 Advanced dark UI with particle canvas, orbiting icons, scroll reveal animations
- 💬 AI chatbox with **real SSE streaming** (word-by-word typewriter effect)
- 🤖 Custom Q&A answers + Google Gemini fallback for free-form questions
- 📬 Contact form with backend storage
- 🌙 Light / Dark theme toggle
- 📱 Fully responsive

## Running Locally

### 1. Python chatbot backend

```bash
cd chatbot_backend
cp .env.example .env
# Add your GOOGLE_API_KEY in .env (optional — works without it using custom Q&A)
pip install fastapi uvicorn pydantic-settings google-genai
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 2. Node.js frontend + proxy

```bash
npm install
node server.js
```

### 3. Open in browser

```
http://localhost:3000
```

## Chatbot API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/chat/suggestions` | Suggested questions |
| POST | `/api/chat/stream` | SSE streaming chat |

## Google Gemini API Key

Get a free key at [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) and add it to `chatbot_backend/.env`:

```
GOOGLE_API_KEY="your-key-here"
```

> Chatbot architecture adapted from [pranavdahal/portfolio-chatbot](https://github.com/pranavdahal/portfolio-chatbot)
