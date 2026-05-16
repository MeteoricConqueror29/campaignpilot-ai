# CampaignPilot AI

AI-powered campaign generation platform.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15, TypeScript, Tailwind, ShadCN UI, Framer Motion, Zustand, Axios |
| Backend | FastAPI, Pydantic, OpenAI SDK, Uvicorn |

## Project structure

```
campaignpilot-ai/
├── frontend/     # Next.js app
├── backend/      # FastAPI app
├── README.md
└── .gitignore
```

## Quick start

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # add OPENAI_API_KEY
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

App: http://localhost:3000

## Phase 1 status

Base architecture only — no business logic, auth, or database yet.
