<div align="center">

# InterAI — AI Interview Assistant

**Practice smarter. Get hired faster.**

A full-stack AI-powered interview preparation platform that generates personalized questions, evaluates your answers in real-time, and produces detailed PDF performance reports.

[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791?style=flat-square&logo=postgresql&logoColor=white)](https://postgresql.org)
[![Groq](https://img.shields.io/badge/Groq-LLaMA%203.3%2070B-F55036?style=flat-square)](https://groq.com)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Features](#-features) · [Architecture](#-architecture) · [Installation](#-installation) · [API Docs](#-api-documentation) · [Roadmap](#-roadmap)

</div>

---

## 🎯 Overview

InterAI is a production-ready AI interview assistant that helps candidates prepare for technical and behavioral interviews. The platform analyzes your CV, generates role-specific questions using **LLaMA 3.3 70B via Groq**, evaluates your responses with detailed feedback, and exports a professional PDF report — all in one seamless experience.

> Built as a portfolio project demonstrating full-stack AI product development with FastAPI, Next.js, PostgreSQL, and LLM integration.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧠 **AI Question Generation** | 5 tailored questions per session using LLaMA 3.3 70B, based on job title and experience |
| 📄 **CV Analysis & Upload** | Parses PDF CVs, extracts skills and experience, generates personalized questions |
| 🎯 **Smart Answer Evaluation** | Scores 0–10 with feedback, strengths, and improvement areas per answer |
| 🎤 **Voice Input** | Web Speech API with English (en-US) and Arabic (ar-EG) toggle |
| 📊 **PDF Report** | Professional A4 report with score breakdown and per-question analysis |
| 🔐 **JWT Authentication** | Secure register/login with bcrypt + HS256 JWT tokens |
| 🎨 **Cinematic Dark UI** | Framer Motion animations, canvas particles, glassmorphism cards |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────┐
│                Frontend (Next.js 15)                 │
│  Landing · Login · Register · Interview · Results    │
└──────────────────────┬──────────────────────────────┘
                       │ REST API (Axios + JWT Bearer)
┌──────────────────────▼──────────────────────────────┐
│                  Backend (FastAPI)                    │
│                                                       │
│  /api/auth/     /api/interview/     /api/cv/          │
│  auth_service   question_engine     cv_service        │
│  passlib+jose   groq client         pypdf2+groq       │
│                 pdf_service (reportlab)               │
└──────────────────────┬──────────────────────────────┘
                       │ SQLAlchemy ORM
┌──────────────────────▼──────────────────────────────┐
│               PostgreSQL Database                     │
│      users ──── interview_sessions ──── questions    │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
ai-interview-assistant/
│
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI app, CORS, routers, DB init
│   │   ├── database.py              # Engine, SessionLocal, Base, get_db
│   │   ├── models/
│   │   │   ├── user.py              # User model (id, email, hashed_password)
│   │   │   └── session.py           # InterviewSession + Question models
│   │   ├── schemas/
│   │   │   ├── user.py              # UserRegister, UserLogin, Token
│   │   │   └── interview.py         # SessionCreate, AnswerSubmit, SessionResponse
│   │   ├── routers/
│   │   │   ├── auth.py              # POST /register /login /token
│   │   │   ├── interview.py         # POST /start /answer · GET /session/{id} /report
│   │   │   └── cv.py                # POST /upload
│   │   └── services/
│   │       ├── auth_service.py      # hash_password, create_token, get_current_user
│   │       ├── question_engine.py   # generate_questions(), evaluate_answer()
│   │       ├── cv_service.py        # extract_text_from_pdf(), analyze_cv()
│   │       └── pdf_service.py       # generate_interview_report() → bytes
│   ├── requirements.txt
│   └── .env
│
└── frontend/
    ├── app/
    │   ├── layout.tsx               # Root layout, fonts, metadata
    │   ├── page.tsx                 # Landing page (hero, features, CTA)
    │   ├── globals.css              # Tailwind, CSS variables, dark background
    │   ├── login/page.tsx           # Login → POST /api/auth/token → localStorage
    │   ├── register/page.tsx        # Register → POST /api/auth/register
    │   ├── interview/
    │   │   ├── page.tsx             # Job title + experience selector
    │   │   └── [id]/page.tsx        # Session: questions, voice input, eval panel
    │   ├── upload/page.tsx          # CV drag & drop → POST /api/cv/upload
    │   ├── results/[id]/page.tsx    # Score ring, stats, accordion, PDF download
    │   └── components/
    │       ├── Navbar.tsx           # Auth-aware (Login/Register or Logout)
    │       ├── VoiceRecorder.tsx    # Web Speech API with EN/AR toggle
    │       └── ParticlesBackground.tsx
    ├── lib/
    │   └── api.ts                   # Axios instance + JWT Bearer interceptor
    └── .env.local
```

---

## 🚀 Installation

### Prerequisites

| Tool | Version | Notes |
|---|---|---|
| Python | 3.10+ | Backend |
| Node.js | 18+ | Frontend |
| PostgreSQL | 17 | Database |
| Groq API Key | — | [Free at console.groq.com](https://console.groq.com) |

### 1. Clone

```bash
git clone https://github.com/YOUR_USERNAME/ai-interview-assistant.git
cd ai-interview-assistant
```

### 2. Database

```bash
psql -U postgres -c "CREATE DATABASE interview_db;"
```

### 3. Backend

```bash
cd backend

# Windows
python -m venv venv
.\venv\Scripts\activate

# Mac/Linux
python -m venv venv && source venv/bin/activate

pip install -r requirements.txt
```

Create `backend/.env`:

```env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/interview_db
SECRET_KEY=your-super-secret-key-change-in-production
```

```bash
uvicorn app.main:app --reload
# API  → http://localhost:8000
# Docs → http://localhost:8000/docs
```

### 4. Frontend

```bash
cd ../frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
npm run dev
# App → http://localhost:3000
```

### 5. Verify

| URL | Expected |
|---|---|
| `http://localhost:3000` | Landing page |
| `http://localhost:8000` | `{"status": "running"}` |
| `http://localhost:8000/check-key` | `{"openai_key_set": true}` |
| `http://localhost:8000/docs` | Swagger UI |

---

## 📦 Dependencies

### Backend (`requirements.txt`)

```
fastapi==0.111.0
uvicorn==0.29.0
groq
python-dotenv==1.0.1
sqlalchemy==2.0.30
psycopg2-binary==2.9.9
python-multipart==0.0.9
pydantic[email]==2.7.1
passlib[bcrypt]==1.7.4
bcrypt==4.0.1
python-jose[cryptography]==3.3.0
pypdf2==3.0.1
reportlab==4.1.0
```

### Frontend

```json
{
  "next": "15.x",
  "axios": "^1.7.x",
  "framer-motion": "^11.x",
  "react-hook-form": "^7.x",
  "zustand": "^4.x",
  "tailwindcss": "^4.x"
}
```

---

## 🔌 API Documentation

### Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register new user |
| `POST` | `/api/auth/login` | ❌ | Login → JWT token |
| `POST` | `/api/auth/token` | ❌ | OAuth2 form (Swagger UI) |

### Interview

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/interview/start` | ✅ | Create session + generate 5 AI questions |
| `POST` | `/api/interview/answer` | ✅ | Submit answer → score + feedback |
| `GET` | `/api/interview/session/{id}` | ✅ | Get session with all questions |
| `GET` | `/api/interview/session/{id}/report` | ✅ | Download PDF report |

### CV

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/cv/upload` | ✅ | Upload PDF → analyze → create session |

### Example Requests

```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "secret123", "full_name": "John Doe"}'

# Start Interview
curl -X POST http://localhost:8000/api/interview/start \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"job_title": "Python Backend Developer", "experience": "2 years"}'

# Submit Answer
curl -X POST http://localhost:8000/api/interview/answer \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question_id": "uuid-here", "answer": "My answer..."}'
```

---

## 🗄 Database Schema

```sql
CREATE TABLE users (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email            VARCHAR UNIQUE NOT NULL,
    hashed_password  VARCHAR NOT NULL,
    full_name        VARCHAR,
    is_active        BOOLEAN DEFAULT TRUE,
    created_at       TIMESTAMP DEFAULT NOW()
);

CREATE TABLE interview_sessions (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID NOT NULL REFERENCES users(id),
    job_title     VARCHAR NOT NULL,
    experience    VARCHAR,
    status        VARCHAR DEFAULT 'in_progress',
    overall_score FLOAT,
    created_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE questions (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id  UUID NOT NULL REFERENCES interview_sessions(id),
    text        TEXT NOT NULL,
    answer      TEXT,
    score       FLOAT,
    feedback    TEXT,
    created_at  TIMESTAMP DEFAULT NOW()
);
```

> Tables are auto-created on startup via `Base.metadata.create_all(bind=engine)`

---

## 🤖 AI Pipeline

```
Input: job_title + experience  OR  CV PDF
              │
              ▼
    Groq API (llama-3.3-70b-versatile)
              │
       generate_questions()
       Numbered list prompt, role-specific
              │
       saved to PostgreSQL
              │
       User answers via textarea or voice
              │
       evaluate_answer()
       Returns: { score, feedback, strengths, improvement }
              │
       generate_interview_report()
       ReportLab A4 · color-coded scores · per-question breakdown
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Background | `#0E1322` | Page background |
| Surface | `#111827` | Cards & panels |
| Blue Accent | `#ADC6FF` | Primary accent, links |
| Green | `#4AE176` | Success, high scores (≥7) |
| Yellow | `#EAB308` | Warning, mid scores (≥5) |
| Red | `#EF4444` | Danger, low scores (<5) |
| Text Primary | `#DEE1F7` | Body text |
| Text Muted | `#8C909F` | Labels, hints |

**Fonts:** Geist Sans (UI) · JetBrains Mono (labels/code)

**Effects:** Glassmorphism · Canvas particles · Framer Motion · backdrop-blur

---

## 🗺 Roadmap

- [x] JWT Authentication (Register / Login / Token)
- [x] AI Question Generation (Groq LLaMA 3.3 70B)
- [x] Answer Evaluation with Score & Feedback
- [x] CV PDF Upload & AI Analysis
- [x] Voice Input (English + Arabic)
- [x] PDF Performance Report
- [x] Cinematic Dark UI + Animations
- [x] Auth-aware Navbar
- [ ] Deployment — Railway (backend) + Vercel (frontend)
- [ ] Whisper API — server-side transcription
- [ ] Webcam emotion detection (MediaPipe)
- [ ] Live coding round (Monaco Editor)
- [ ] Interview history dashboard
- [ ] Email report delivery
- [ ] Docker Compose

---

## 🤝 Contributing

```bash
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
# Open a Pull Request
```

---

## 📄 License

MIT — see [LICENSE](LICENSE)

---

## 👨‍💻 Author

**Eng. Eslam Hany** — AI Developer & Full-Stack Engineer

[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat-square&logo=github)](https://github.com/YOUR_USERNAME)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/YOUR_USERNAME)

---

<div align="center">

**FastAPI · Next.js · PostgreSQL · Groq AI · ReportLab**

*If this helped you, drop a ⭐ on GitHub*

</div>
