# 🚀 SkillSwap — Peer-to-Peer Knowledge & Skill Barter Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat&logo=socketdotio&logoColor=white)](https://socket.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**SkillSwap** is a modern, full-stack knowledge exchange platform enabling professionals, students, and creators to swap skills directly with zero financial transactions (e.g., exchanging React.js / Web Development mentorship for Social Media Marketing / UI/UX Design).

---

## 🌟 Key Features

- 🧠 **AI-Powered Match Engine**: Computes mutual compatibility (0–100%) factoring in bidirectional skill barter, schedule availability, experience levels, and trust ratings.
- 🤝 **Proposal & Agreement Lifecycle**: Formal exchange proposals seamlessly convert into tracked barter agreements with session quotas and milestones.
- 📅 **Session Scheduling & Calendar**: Timezone-aware booking with Google Meet, Zoom, or manual meeting link generation + one-click WhatsApp sharing.
- 🎥 **Video Classroom & Courseware**: Upload lecture recordings with automatic playback progress, resume positions, and downloadable PDF/resource attachments.
- 💬 **Real-Time Chat & Presence**: Low-latency direct messaging, typing indicators, online/offline status, and instant push notifications via WebSockets.
- ⭐ **Trust & Rating System**: Double-sided reviews, completion metrics, and user trust scores.
- 🛡️ **Admin Backoffice**: Comprehensive moderation panel for user management, dispute/report handling, skills taxonomy, and platform analytics.

---

## 🏗️ System Architecture

```
skillswap/
├── client/                 # React 18 + Vite Frontend Application
│   ├── src/
│   │   ├── components/     # UI, Common & Layout Components
│   │   ├── features/       # Redux Slices (Auth, Chat, Notifications, Theme)
│   │   ├── hooks/          # Custom Hooks (useAuth, useSocket, useToast, etc.)
│   │   ├── layouts/        # Public, Auth, App, and Admin Layouts
│   │   ├── pages/          # Application Routes & Pages
│   │   ├── services/       # Centralized Axios API Services
│   │   └── types/          # TypeScript Type Definitions
│   └── package.json
│
├── server/                 # Express.js + TypeScript Backend API
│   ├── src/
│   │   ├── config/         # Environment, Database & Cloudinary config
│   │   ├── controllers/    # Route Controllers
│   │   ├── middlewares/    # Auth, Validation, Error & Rate Limiting
│   │   ├── models/         # Mongoose Schemas & Models
│   │   ├── routes/         # Express API Route Definitions
│   │   ├── scripts/        # Database Seeding Script (seed.ts)
│   │   ├── services/       # Matching, Meeting, Upload & Email Services
│   │   └── socket/         # Socket.IO Gateway & Chat Handlers
│   └── package.json
│
├── docker-compose.yml      # Multi-container Docker orchestration
└── CLIENT_HANDOVER_GUIDE.md # Complete Client Handover & Usage Guide
```

---

## ⚡ Quick Start (Local Development)

### Prerequisites
- **Node.js**: v18+ or v20+ installed
- **MongoDB**: Local MongoDB instance running on `localhost:27017` (or a MongoDB Atlas connection URI)

### 1. Clone & Install Dependencies
```bash
# Install server and client dependencies in one command
npm run install:all
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in both `server/` and `client/`:
```bash
# Server
cp server/.env.example server/.env

# Client
cp client/.env.example client/.env
```

### 3. Seed Demo Data
Populate the database with pre-configured categories, skills, sample barter agreements, video lectures, and demo users:
```bash
npm run seed
```

### 4. Start the Application
Open two terminal windows:

**Terminal 1 — Start Backend Server:**
```bash
npm run dev:server
# Server will run on http://localhost:5000
```

**Terminal 2 — Start Frontend Client:**
```bash
npm run dev:client
# Client will run on http://localhost:5173
```

Visit **`http://localhost:5173`** in your browser!

---

## 🔑 Demo & Test Accounts

After running `npm run seed`, the following test accounts are ready to use:

| Role / User | Email | Password | Teaches | Wants to Learn |
| :--- | :--- | :--- | :--- | :--- |
| **User (Ali)** | `ali@skillswap.com` | `Password123!` | WordPress, React.js | Social Media Marketing, Meta Ads |
| **User (Ahmed)** | `ahmed@skillswap.com` | `Password123!` | Social Media Marketing, Meta Ads | WordPress, React.js |
| **User (Sara)** | `sara@skillswap.com` | `Password123!` | Figma UI/UX, Photoshop | Adobe Premiere Pro |
| **User (Usman)** | `usman@skillswap.com` | `Password123!` | Python, Machine Learning | Figma UI/UX |
| **👑 Admin** | `admin@skillswap.com` | `AdminPass123!` | *Platform Administrator* | *Admin Dashboard (`/admin`)* |

---

## 🐳 Docker Deployment (One-Click)

To launch the complete application stack (MongoDB + Server + Client Nginx) with Docker:

```bash
docker compose up --build
```
- Frontend will be accessible at: **`http://localhost`** (Port 80)
- Backend API will be accessible at: **`http://localhost:5000`**

---

## 📖 Complete Documentation
For full operational instructions, user workflows, admin guide, production deployment steps, and maintenance procedures, refer to:
👉 **[`CLIENT_HANDOVER_GUIDE.md`](./CLIENT_HANDOVER_GUIDE.md)**
