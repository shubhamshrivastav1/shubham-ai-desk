# Shubham AI Desk

A responsive personal developer workspace for Shubham Shrivastav, with a resume-powered AI profile assistant.

## Features

- Responsive desktop, tablet, and mobile layouts
- Personal overview, profile, technical skills, experience, projects, education, and certifications
- Working LinkedIn, GitHub, and portfolio links
- Downloadable PDF resume
- New-chat action and quick question prompts
- HireMeAI backend integration through `POST /chat`
- API connection status and visible error handling

## Project structure

```text
hiremeai/
├── backend/
│   ├── interview_qa.json
│   ├── main.py
│   ├── my_resume.pdf
│   └── requirements.txt
├── frontend/
│   ├── public/resume-shubham-shrivastav.pdf
│   ├── src/App.jsx
│   ├── src/main.jsx
│   ├── src/styles.css
│   ├── .env.example
│   └── package.json
└── README_FRONTEND_SETUP.md
```

## Setup

See [README_FRONTEND_SETUP.md](README_FRONTEND_SETUP.md) for beginner-friendly local run and deployment steps, including `VITE_API_URL`, backend CORS, and Vercel configuration.

## Profile links

- [LinkedIn](https://www.linkedin.com/in/shubham-shrivastav-911078294/)
- [GitHub](https://github.com/shubhamshrivastav1)
- [Portfolio](https://shubham-portfolio-six-gamma.vercel.app/)
