# shubham-ai-desk
Shubham AI Desk – Personal AI Workspace with AI Interview Assistant, Resume-Based Q&amp;A, Interactive Chatbot and Responsive React + FastAPI Dashboard.

<div align="center">

# Shubham AI Desk

**A personal AI workspace where recruiters can explore my profile and chat with an assistant that answers from my resume.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Groq](https://img.shields.io/badge/LLM-Groq-F55036)](https://groq.com)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)](https://www.python.org)

[Portfolio](https://shubham-portfolio-six-gamma.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/shubham-shrivastav-911078294/) · [GitHub](https://github.com/shubhamshrivastav1)

<img width="100%" alt="Shubham AI Desk - overview dashboard" src="https://github.com/user-attachments/assets/782fccff-bf87-453e-ba01-1f9257234b58" />


</div>



## 🚀 Live Demo

[**View Shubham AI Desk – Live Demo**](https://shubham-ai-desk-1s8e.vercel.app/)

## ⚙️ Backend API

[**Shubham AI Desk – Backend API**](https://shubham-ai-desk.vercel.app/)

## ⚙️ Backend API Health Check

[**Check Backend API Status**](https://shubham-ai-desk.vercel.app/health)

---

## Overview

**Shubham AI Desk** combines a responsive developer-portfolio dashboard with **HireMeAI**, a resume-grounded interview assistant. Instead of reading a static CV, a recruiter can ask questions such as *"Tell me about yourself"* or *"Explain the QuickShow project"* and get a natural answer built from my actual resume and a prepared interview knowledge base.

The assistant is instructed to stay grounded: it must not invent experience, skills or personal details, and it replies *"I don't have enough information to answer that"* when the data does not cover a question.

## Features

- **Resume-powered AI chat** with quick-start prompts, copy-answer button, loading state and visible error handling
- **Live API status** indicator (`AI CONNECTED` / `AI OFFLINE`) driven by a `/health` check
- **Portfolio sections:** About and Skills, Experience, Projects, Education and Certifications
- **Downloadable resume** (PDF) and links to LinkedIn, GitHub and portfolio
- **Fully responsive** layout for desktop, tablet and mobile (slide-in navigation drawer)
- **183 prepared Q&A** across 7 categories (HR, JavaScript and React, Node/Express/MongoDB, projects, experience, CS fundamentals, practical development)
- **Configurable CORS**, including Vercel preview deployments

## Screenshots

### AI interview assistant


<img width="100%" height="912" alt="Chat with Shubham AI" src="https://github.com/user-attachments/assets/cf50ff37-3bb6-4a96-a26b-4e924f902e91" />


### Portfolio sections

<table>
  <tr>
    <td width="50%"><img alt="image" src="https://github.com/user-attachments/assets/b1e7dd1b-1d1d-427f-980c-f1aadf2384eb" />
<br><sub><b>About and Skills</b></sub></td>
    <td width="50%"><img alt="image" src="https://github.com/user-attachments/assets/0e59853d-da21-4560-aa2f-1bac1dbdff24" />
<br><sub><b>Work Experience</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img alt="image" src="https://github.com/user-attachments/assets/7241e16b-35c8-4369-a87d-393f1953ed2a" />
<br><sub><b>Featured Projects</b></sub></td>
    <td width="50%"><img src="https://github.com/user-attachments/assets/8522e282-e735-481c-960e-79bff101f01a" />
<br><sub><b>Education and Certifications</b></sub></td>
  </tr>
</table>

### Mobile

<div align="center">
  <img width="320" alt="Mobile layout" src="https://github.com/user-attachments/assets/e9469c76-10d0-4c48-99f6-d94f7229fcbf" />
  &nbsp;&nbsp;&nbsp;
  <img width="320" alt="Mobile layout" src="https://github.com/user-attachments/assets/6e2ebef2-1f9d-4b99-b381-3a5ab62b637e" />
  &nbsp;&nbsp;&nbsp;
  <img width="320" alt="image" src="https://github.com/user-attachments/assets/8742a046-e928-45d3-ba50-f03b68096134" />



</div>

## How it works

```
 ┌──────────────┐   POST /chat {question}   ┌──────────────────────────────┐
 │ React + Vite │ ────────────────────────▶ │          FastAPI             │
 │  (frontend)  │ ◀──────────────────────── │                              │
 └──────────────┘        { answer }         │ 1. Read my_resume.pdf        │
                                            │ 2. Parse resume → JSON (LLM) │
                                            │ 3. Find top-4 relevant Q&A   │
                                            │ 4. Build grounded prompt     │
                                            │ 5. Generate answer (LLM)     │
                                            └───────────────┬──────────────┘
                                                            │
                                                  Groq · openai/gpt-oss-120b
```

1. The backend extracts text from `my_resume.pdf` with **pypdf**.
2. The LLM converts that text into structured JSON (skills, experience, projects, education) validated by a **Pydantic** schema.
3. A keyword-overlap search picks the 4 most relevant entries from `interview_qa.json`.
4. The resume JSON and matched Q&A are placed in a system prompt with strict rules (no invention, treat data as reference only, answer in the interviewer's language).
5. The model answers as if the candidate were speaking to the interviewer.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 6, lucide-react, custom CSS |
| Backend | Python, FastAPI, Uvicorn, Pydantic |
| AI | Groq API, `openai/gpt-oss-120b` |
| Document parsing | pypdf |
| Deployment | Vercel (frontend), any Python host for the API |

## Project structure

```text
.
├── backend/
│   ├── main.py              # FastAPI app: /health and /chat
│   ├── interview_qa.json    # Prepared interview Q&A knowledge base
│   ├── my_resume.pdf        # Resume used as the source of truth
│   └── requirements.txt
├── frontend/
│   ├── public/              # Downloadable resume PDF
│   ├── src/
│   │   ├── App.jsx          # Dashboard, sections and chat panel
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
├── docs/screenshots/        # Images used in this README
└── README.md
```

## Getting started

### Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer
- A free [Groq API key](https://console.groq.com/keys)

### 1. Clone

```bash
git clone https://github.com/shubhamshrivastav1/shubham-ai-desk.git
cd shubham-ai-desk
```

### 2. Run the backend

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

Create `backend/.env`:

```env
GROQ_API_KEY=your_groq_api_key
FRONTEND_ORIGINS=http://localhost:5173
```

Start the server:

```bash
uvicorn main:app --reload
```

The API runs at `http://localhost:8000` (interactive docs at `/docs`).

### 3. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev
```

Open **http://localhost:5173**.

## Configuration

| Variable | Where | Description |
|---|---|---|
| `GROQ_API_KEY` | `backend/.env` | Groq API key (required) |
| `FRONTEND_ORIGINS` | `backend/.env` | Comma-separated list of allowed frontend origins (CORS) |
| `VITE_API_URL` | `frontend/.env` | Base URL of the backend, without a trailing slash |

> Keep `GROQ_API_KEY` only in the backend `.env`. Never put it in the frontend or commit it.

## API reference

### `GET /health`

```json
{ "success": true, "service": "HireMeAI", "status": "Running" }
```

### `POST /chat`

Request:

```json
{ "question": "Explain the QuickShow project" }
```

Response:

```json
{
  "success": true,
  "question": "Explain the QuickShow project",
  "answer": "QuickShow is a full-stack movie-ticket booking platform built with the MERN stack..."
}
```

`question` must be 1 to 5000 characters. Errors return an HTTP 500 with a `detail` message.

## Customize it for yourself

1. Replace `backend/my_resume.pdf` and `frontend/public/resume-shubham-shrivastav.pdf` with your resume.
2. Edit `backend/interview_qa.json`: update the personal details (salary, notice period, relocation, etc.) to match your real situation.
3. Update the profile text, skills, projects and links at the top of `frontend/src/App.jsx`.

## Deployment

**Frontend (Vercel):** import the repository, set the root directory to `frontend`, and add `VITE_API_URL=https://your-backend-domain`.

**Backend (Render, Railway or similar):** set the root directory to `backend`, install with `pip install -r requirements.txt`, and start with:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

Add `GROQ_API_KEY` and set `FRONTEND_ORIGINS` to your deployed frontend URL. Vercel preview URLs (`*.vercel.app`) are already allowed by the backend.

## Roadmap

- [ ] Cache the parsed resume instead of re-parsing on every request (faster, cheaper)
- [ ] Semantic search with embeddings instead of keyword matching
- [ ] Conversation memory for follow-up questions
- [ ] Streaming responses
- [ ] Hindi / Hinglish question support in retrieval

## Author

**Shubham Shrivastav**: Full Stack Developer (MERN), Mumbai, India

[LinkedIn](https://www.linkedin.com/in/shubham-shrivastav-911078294/) · [GitHub](https://github.com/shubhamshrivastav1) · [Portfolio](https://shubham-portfolio-six-gamma.vercel.app/)
