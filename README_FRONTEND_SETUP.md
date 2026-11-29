# Shubham AI Desk — Frontend Setup

This frontend replaces the original HireMeAI frontend with a responsive personal developer workspace. It keeps the existing FastAPI `/chat` endpoint and the resume + prepared interview Q&A answer flow.

## 1. Start the backend

From the `backend` folder, create a `.env` file containing your existing Groq key:

```env
GROQ_API_KEY=your_groq_api_key
FRONTEND_ORIGINS=http://localhost:5173,https://shubham-portfolio-six-gamma.vercel.app
```

Install backend dependencies if they are not installed, then start FastAPI (example):

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend should be available at `http://localhost:8000`. The frontend uses `/health` to show its connection status and sends questions to `/chat`.

## 2. Start the frontend

Open a terminal in `frontend`:

```bash
npm install
```

Copy `.env.example` to `.env` (or `.env.local`) and keep this for local development:

```env
VITE_API_URL=http://localhost:8000
```

Then run:

```bash
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## 3. Deploy

Deploy the `frontend` folder as a Vercel project. Set this environment variable in Vercel:

```env
VITE_API_URL=https://YOUR-DEPLOYED-BACKEND-DOMAIN
```

Replace the example with the real deployed FastAPI backend URL (no trailing slash), then redeploy the frontend. Also add the frontend's production domain to the backend's `FRONTEND_ORIGINS` environment variable and redeploy/restart the backend.

## 4. Resume and profile links

The Download Resume button serves `frontend/public/resume-shubham-shrivastav.pdf`. LinkedIn, GitHub, and portfolio buttons use the profile URLs provided for this project.

## Notes

- “New conversation” clears the visible conversation in the browser. The current backend endpoint accepts one question per request and does not persist conversation history server-side.
- The assistant needs a working backend and valid `GROQ_API_KEY` to generate answers. If the API is offline, the interface shows an error instead of pretending the answer was generated.
- The content in About, Experience, Projects, Education, and Skills is based on the resume included in the supplied HireMeAI project.
