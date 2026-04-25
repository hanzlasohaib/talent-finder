# 🚀 CampusConnect – University Talent Finder App

<p align="center">
  <b>An intra-university talent discovery and opportunity platform</b><br/>
  Built for <b>SURGE ’25 Web Hackathon</b>
</p>

---

## 📌 Overview
CampusConnect is a centralized platform that enables university students to discover opportunities and collaborate on projects, jobs, startups, and competitions.

It eliminates fragmented communication by providing a **single ecosystem** where students can:
- 🔍 Find opportunities (Talent Seeker)
- 📢 Post opportunities (Talent Finder)

---

## 🎯 Problem Statement
Students often struggle to find collaborators, internships, or project partners within their university.

CampusConnect solves this by creating an **internal job marketplace** that connects talent with opportunity efficiently.

---

## ✨ Core Features

### 🔐 Authentication System
- User Registration & Login  
- Email Verification  
- Password Reset  
- OAuth (Google, GitHub)  
- Profile Management  
- 🔄 Role Switching (Finder ↔ Seeker without logout)

---

### 🏠 Landing Page
- Clean, modern UI  
- Platform overview  
- Quick onboarding  

---

### 📊 Talent Finder Dashboard
- Create opportunities:
  - Academic Projects  
  - Startup Collaborations  
  - Part-time Jobs  
  - Hackathon Teams  
- Save drafts  
- Edit/Delete posts  
- Mark as filled  
- Manage applicants:
  - View profiles  
  - Shortlist candidates  
  - Message applicants  
- 📈 Analytics:
  - Views  
  - Applications  
  - Engagement rate  

---

### 🔎 Talent Seeker Dashboard
- Browse all opportunities  
- Advanced filtering:
  - Title  
  - Type  
  - Tags  
- Personalized recommendations  
- Bookmark jobs  
- Track application status:
  - Pending  
  - Shortlisted  
  - Rejected  
  - Accepted  
- Apply with:
  - Resume upload  
  - Proposal message  

---

### 🧠 Engineering Logic (Key Innovation)

#### 🎯 Match Score System
Calculates compatibility between user skills and job requirements.

Formula:
Match Score (%) = (Matched Skills / Total Required Skills) × 100

Example:
"You match 85% of this opportunity"

---

#### 🤖 Recommendation Engine
- Suggests jobs based on:
  - Skills  
  - Interests  
  - User activity  

---

### 💬 Real-Time Chat System
- One-to-one messaging  
- WebSockets / Firebase  
- Push Notifications  

---

### 🗄️ Database Integration
Stores:
- Users  
- Job Posts  
- Applications  
- Messages  

Ensures consistency, scalability, and performance.

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)  
- Tailwind CSS  
- Framer Motion  

### Backend
- Node.js (Express) / Flask  

### Database
- MongoDB / MySQL  

### Realtime & Authentication
- Firebase / WebSockets  
- JWT Authentication  
- OAuth (Google, GitHub)  

---

## ⚙️ System Architecture

Frontend (React)
        │
        ▼
Backend API (Node.js / Flask)
        │
        ▼
Database (MongoDB / MySQL)
        │
        ▼
Realtime Layer (WebSockets / Firebase)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/campusconnect.git
cd campusconnect
```

---

## 🔧 Backend Setup (FastAPI)

### 1. Navigate to backend

```bash
cd backend
```

### 2. Create virtual environment

```bash
python -m venv .venv
```

### 3. Activate virtual environment

**Windows:**

```bash
.venv\Scripts\activate
```

**Mac/Linux:**

```bash
source .venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure environment variables

Create a `.env` file:

```env
DATABASE_URL=postgresql+psycopg2://username:password@localhost:5432/coride_finder
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

### 6. Run backend server

```bash
python -m uvicorn app.main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

---

## 💻 Frontend Setup (React)

### 1. Navigate to frontend

```bash
cd ../frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

### 4. Run frontend

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push and open a pull request

---

## 👨‍💻 Author

**Hanzla Sohaib**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!