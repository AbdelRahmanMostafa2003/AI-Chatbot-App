# AI Chat Application

Frontend-first React chat UI with a FastAPI backend bridge for local testing.

## Project Structure

```text
AI chat bot/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```

## Setup

### Backend

1. Copy `backend/.env.example` to `backend/.env`.
2. Add your OpenRouter API key to `backend/.env`.
3. Install dependencies with `pip install -r requirements.txt`.
4. Run the server with `uvicorn main:app --reload` from the `backend` folder.

### Frontend

1. Install dependencies with `npm install` from the `frontend` folder.
2. Run the UI with `npm run dev`.

## Notes

- The frontend sends chat messages to the backend `POST /chat` endpoint.
- `backend/.env` is ignored so secrets are not committed to GitHub.
- `frontend/dist` and `frontend/node_modules` are ignored as generated files.