# ✈️ AuraTrip AI — Autonomous Multi-Agent Travel Planner

[![Live Demo](https://img.shields.io/badge/Live%20Demo-aura--trip--ai.vercel.app-3a7bd5?style=for-the-badge&logo=vercel)](https://aura-trip-ai.vercel.app/)
[![Backend API](https://img.shields.io/badge/Backend%20API-Render-2ecc71?style=for-the-badge&logo=render)](https://auratrip-ai-backend.onrender.com/health)
[![Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20Groq%20%2B%20LangGraph-7ab8f5?style=for-the-badge)](https://aura-trip-ai.vercel.app/)

**AuraTrip AI** is a state-of-the-art, full-stack MERN travel planning platform that replaces hours of tedious search with autonomous multi-agent AI orchestration. By coordinating 4 specialized AI agents in real-time, AuraTrip AI converts plain-text travel prompts into detailed, downloadable itineraries backed by live flight data, real-time hotel web searches, and cloud persistence.

---

## 🌐 Live Deployments

- 📱 **Frontend Web Application (Vercel):** [https://aura-trip-ai.vercel.app/](https://aura-trip-ai.vercel.app/)
- ⚡ **Backend REST & SSE API (Render):** [https://auratrip-ai-backend.onrender.com/](https://auratrip-ai-backend.onrender.com/)

---

## 🤖 Multi-Agent Pipeline Architecture

Unlike traditional single-prompt chatbots, AuraTrip AI uses an agentic graph workflow where specialized agents execute sequentially to gather data and synthesize trip plans:

```mermaid
graph TD
    User([👤 User Prompt]) --> FlightAgent[✈️ 1. Flight Search Agent]
    FlightAgent -->|AviationStack API| HotelAgent[🏨 2. Hotel Search Agent]
    HotelAgent -->|Tavily Web AI| ItineraryAgent[🗓️ 3. Itinerary Planner Agent]
    ItineraryAgent -->|Groq LLaMA 3.3 70B| FinalAgent[🧠 4. Final Synthesis Agent]
    FinalAgent -->|Server-Sent Events Stream| ReactUI[💻 React Glassmorphic UI]
    FinalAgent -->|Persist History| MongoDB[(🍃 MongoDB Atlas `chats`)]
```

### Agent Roles:
1. **✈️ Flight Search Agent:** Queries live flight routes, departure/arrival schedules, and carrier options via the **AviationStack REST API**.
2. **🏨 Hotel Search Agent:** Scours top-rated luxury & boutique hotel accommodations matching user budget using **Tavily AI Search**.
3. **🗓️ Itinerary Planner Agent:** Crafts personalized day-by-day travel itineraries, local dining recommendations, and sightseeing schedules powered by **Groq LLaMA 3.3 70B** (`llama-3.3-70b-versatile`).
4. **🧠 Final Synthesis Agent:** Blends flight details, hotel options, and daily schedules into a cohesive, downloadable travel plan.

---

## 🌟 Key Features

- **⚡ Sub-Second AI Generation:** Harnesses Groq's high-speed LPU infrastructure running Meta's LLaMA 3.3 70B model.
- **📡 Real-Time SSE Streaming:** Live Server-Sent Events (SSE) stream agent progress updates to the React UI as each node completes.
- **🔐 User Auth & Workspace:** JWT token authentication allowing users to sign up, log in, and manage their saved travel history securely.
- **🍃 MongoDB Cloud Memory:** Every generated trip plan is saved under the user's account in MongoDB Atlas (`chats` collection).
- **📥 One-Click Export:** Download any generated plan directly as a clean Markdown (`.md`) file for offline travel.
- **🎨 Glassmorphic Dark UI:** Built with React 18, Vite, and modern CSS featuring responsive layouts, glowing micro-animations, and dynamic status badges.

---

## 🛠️ Tech Stack

| Component | Technology / Service | Description |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind/CSS | Glassmorphic SPA hosted on **Vercel** |
| **Backend API** | Node.js, Express.js | REST & SSE API hosted on **Render** |
| **AI LLM** | Groq LLaMA 3.3 70B | Ultra-fast LLM inference via `groq-sdk` |
| **Agent Framework**| `@langchain/langgraph` | Multi-agent state graph pipeline |
| **Database** | MongoDB Atlas (Mongoose) | Persistent user sessions (`users`) & trip chats (`chats`) |
| **Flight API** | AviationStack API | Real-time aviation flight data |
| **Search API** | Tavily Web Search API | High-accuracy web search for hotel stays |

---

## 📂 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection (db.js)
│   │   ├── models/          # Mongoose schemas (User.js, TripPlan.js)
│   │   ├── middleware/      # JWT auth middleware (authMiddleware.js)
│   │   ├── tools/           # AviationStack (flightTool.js) & Tavily (tavilyTool.js)
│   │   ├── agents/          # Flight, Hotel, Itinerary, and Final agent modules
│   │   ├── graph/           # Multi-agent state graph execution pipeline
│   │   ├── controllers/     # Trip planning, SSE stream, & Auth controllers
│   │   ├── routes/          # Express API routes (/api/auth, /api/plan-trip)
│   │   └── server.js        # Main Express server entry point
│   ├── .env                 # Backend keys & database URI
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React UI components (LandingPage, Navbar, AuthModal, etc.)
│   │   ├── config.js        # API Base URL pointing to Render backend
│   │   ├── App.jsx          # App layout & stream management
│   │   ├── index.css        # Glassmorphic dark design system styles
│   │   └── main.jsx
│   ├── .env                 # VITE_API_URL configuration
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js:** v18+ or v22+
- **MongoDB:** Local MongoDB instance or MongoDB Atlas Connection String
- **API Keys:** Groq API Key, Tavily API Key, AviationStack API Key

### 1. Clone Repository & Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

Create a `.env` file inside `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/AI-Travel-Planner?retryWrites=true&w=majority
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
AVIATIONSTACK_API_KEY=your_aviationstack_api_key
JWT_SECRET=your_jwt_secret_key
```

Start the backend server:

```bash
npm run dev
# Backend API will start on http://localhost:5000
```

### 2. Setup Frontend

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

Create a `.env` file inside `frontend/.env`:

```env
VITE_API_URL=https://auratrip-ai-backend.onrender.com
```

Start the frontend development server:

```bash
npm run dev
# React App will launch on http://localhost:3000
```

---

## 🔌 API Documentation

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Server health status check | No |
| `POST` | `/api/auth/register` | Register new user account | No |
| `POST` | `/api/auth/login` | Authenticate user & receive JWT token | No |
| `GET` | `/api/auth/me` | Get current logged-in user profile | Yes (Bearer Token) |
| `POST` | `/api/plan-trip` | Generate complete trip plan (JSON response) | Optional |
| `POST` | `/api/plan-trip/stream` | Stream agent execution progress via SSE | Optional |
| `GET` | `/api/history?userId=<username>` | Fetch saved travel plans for user | Optional |

---

## 📜 License & Acknowledgments

This project is open-source under the MIT License. Special thanks to the teams behind **Groq**, **LangGraph**, **Tavily**, **AviationStack**, and **MongoDB Atlas** for their tools.
