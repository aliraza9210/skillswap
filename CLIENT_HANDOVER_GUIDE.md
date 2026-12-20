# 📋 SkillSwap — Complete Client Handover & Usage Guide

Welcome to the **SkillSwap** project handover! This comprehensive guide provides everything you need to set up, operate, manage, and deploy the SkillSwap platform for production use.

---

## 📑 Table of Contents
1. [Project Overview & Deliverables](#1-project-overview--deliverables)
2. [Prerequisites & System Requirements](#2-prerequisites--system-requirements)
3. [Local Setup & Launch Instructions](#3-local-setup--launch-instructions)
4. [Pre-Configured Demo Accounts](#4-pre-configured-demo-accounts)
5. [End-to-End User Feature Walkthrough](#5-end-to-end-user-feature-walkthrough)
6. [Administrator Backoffice Guide](#6-administrator-backoffice-guide)
7. [Environment Variables Reference](#7-environment-variables-reference)
8. [Production Deployment Guide](#8-production-deployment-guide)
9. [Database Maintenance & Backups](#9-database-maintenance--backups)
10. [Troubleshooting & FAQ](#10-troubleshooting--faq)

---

## 1. Project Overview & Deliverables

SkillSwap is a full-stack platform designed for reciprocal, cashless skill exchanges.

### Deliverables Checklist
- ✅ **Frontend Application**: React 18 SPA with TypeScript, Vite, Tailwind CSS, Redux Toolkit, and Framer Motion.
- ✅ **Backend API Server**: Node.js & Express 5 API with TypeScript, MongoDB (Mongoose), and Zod input validation.
- ✅ **Real-Time WebSocket Gateway**: Socket.IO server handling instant messaging, presence tracking, and live notifications.
- ✅ **Matching Algorithm Engine**: 5-factor scoring engine with explainable match breakdown.
- ✅ **Courseware & Video Player**: Lecture streaming with resume positions and resource repository.
- ✅ **Admin Panel**: Backoffice dashboard for user moderation, skill management, reports, and platform metrics.
- ✅ **Docker Containerization**: `Dockerfile`s and `docker-compose.yml` for turnkey deployment.
- ✅ **Automated Seed Data**: Rich demonstration database script (`npm run seed`).

---

## 2. Prerequisites & System Requirements

### Hardware Requirements
- **Development**: Any modern PC/Mac with 4GB+ RAM.
- **Production Server**: Minimum 1 vCPU, 2GB RAM (4GB RAM recommended for heavy video/socket loads).

### Software Requirements
- **Node.js**: v18.x or v20.x ([Download Node.js](https://nodejs.org/))
- **npm**: v9.x or higher (comes with Node.js)
- **MongoDB**: v6.0+ or v7.0+ local server OR a free cloud cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Docker** (Optional, for containerized deployment): [Docker Desktop](https://www.docker.com/products/docker-desktop/)

---

## 3. Local Setup & Launch Instructions

### Step 1: Install Dependencies
From the project root folder, run:
```bash
npm run install:all
```
*(This automatically runs `npm install` inside both `/server` and `/client` folders).*

### Step 2: Set Up Environment Variables
Ensure `.env` files are in place:
```bash
# Server environment
cp server/.env.example server/.env

# Client environment
cp client/.env.example client/.env
```

### Step 3: Seed Demo Data
Ensure your MongoDB service is running (e.g. `mongodb://localhost:27017`), then run:
```bash
npm run seed
```
This sets up sample categories, skills, users, barter proposals, active agreements, scheduled sessions, and video lectures.

### Step 4: Run the Application
Open two terminal windows:

#### Terminal 1 (Backend):
```bash
npm run dev:server
```
*Backend runs at: `http://localhost:5000`*

#### Terminal 2 (Frontend):
```bash
npm run dev:client
```
*Frontend runs at: `http://localhost:5173`*

Open **`http://localhost:5173`** in your browser to start using SkillSwap!

---

## 4. Pre-Configured Demo Accounts

All demo accounts have been seeded with realistic profiles, skills, and histories:

| Account | Email | Password | Role / Details |
| :--- | :--- | :--- | :--- |
| **Ali (Web Dev)** | `ali@skillswap.com` | `Password123!` | Teaches React & WordPress; Learning Social Media Marketing. Has an active agreement with Ahmed. |
| **Ahmed (Marketer)** | `ahmed@skillswap.com` | `Password123!` | Teaches SMM & Meta Ads; Learning WordPress. Has an active agreement with Ali. |
| **Sara (UI/UX)** | `sara@skillswap.com` | `Password123!` | Teaches Figma UI/UX; Learning Adobe Premiere Video Editing. |
| **Usman (AI/ML)** | `usman@skillswap.com` | `Password123!` | Teaches Python & ML; Learning UI/UX Design. |
| **Admin** | `admin@skillswap.com` | `AdminPass123!` | Platform Administrator with full access to `/admin` backoffice. |

---

## 5. End-to-End User Feature Walkthrough

### 1. Profile Setup & Availability
1. Log in as any user.
2. Go to **Profile** (`/profile/edit`) to customize:
   - Full name, bio, experience level (Beginner / Intermediate / Advanced / Expert), location, and avatar.
   - **Skills You Teach**: The skills you offer to mentor others in.
   - **Skills You Want to Learn**: The skills you wish to learn.
3. Go to **Settings > Availability** (`/settings/availability`):
   - Toggle days of the week and define available time slots (e.g. Monday 18:00–21:00).
   - Set your local timezone. This is used by the matching engine to ensure timezone compatibility.

### 2. Discover & Match Engine
1. Click **Matches** (`/matches`) to see the AI Compatibility Engine in action:
   - Each card displays a **Match Score (0–100%)** and granular breakdown tags (Mutual Skills, Experience, Availability, Trust).
2. Click **Discover** (`/discover`) to search and filter through all mentors by skill name, rating, or experience level.

### 3. Sending an Exchange Proposal
1. From any user's profile or card, click **"Propose Exchange"**.
2. Select:
   - **Skill you will teach**
   - **Skill you want to learn**
   - **Number of sessions** (e.g. 4, 8, 12 sessions)
   - **Duration per session** (e.g. 45 min, 60 min)
   - **Preferred days & times**
   - Personal introductory message.
3. Submit the proposal. The recipient receives an instant in-app and WebSocket notification.

### 4. Accepting Proposals & Initializing Agreements
1. The receiver navigates to **Proposals** (`/proposals`).
2. They can **Accept**, **Decline**, or negotiate via Direct Message.
3. Upon acceptance, the system automatically creates a legally tracked **Barter Agreement** (`/agreements`).

### 5. Managing the Agreement Workspace
In the Agreement Details page (`/agreements/:id`):
- **Progress Tracker**: Displays sessions completed vs total quota for each participant.
- **Session Scheduler**: Schedule upcoming 1-on-1 sessions.
  - Choose meeting provider: **Google Meet**, **Zoom**, or **Manual URL**.
  - Click **"Share via WhatsApp"** to generate an instant formatted invite link with time and meeting URL.
- **Video Classroom**:
  - Teachers can upload video lectures (`.mp4`, `.mov`).
  - Learners can stream videos with automatic **progress tracking** (resumes where they left off and marks as completed when 90%+ watched).
- **Resource Center**:
  - Upload supporting PDFs, templates, cheatsheets, and project files.

### 6. Real-Time Chat & Direct Messages
- Click **Messages** (`/messages`) to access the chat window.
- Features real-time typing indicators, online/offline green status dot, message timestamps, and unread counters.

### 7. Completing Barters & Leaving Reviews
1. Once all sessions are marked complete, either participant can click **"Complete Agreement"**.
2. Both users are prompted to leave a 1-5 star rating and written testimonial.
3. Ratings immediately update the user's public profile and improve their Trust Score in the matching engine.

---

## 6. Administrator Backoffice Guide

Log in using `admin@skillswap.com` / `AdminPass123!` and navigate to `/admin`.

### Admin Capabilities:
1. **Platform Dashboard (`/admin`)**:
   - Total registered users, active barter agreements, completed sessions, and platform growth metrics.
   - Interactive charts (Session activity, User acquisition).
2. **User Moderation (`/admin/users`)**:
   - View complete user list, email verification status, and completed exchanges.
   - **Suspend / Unsuspend** violating accounts with reason logs.
   - **Verify Badge** manual granting.
   - Delete abusive accounts.
3. **Skills & Categories Manager (`/admin/skills`)**:
   - Add new categories (e.g., "Language Learning", "Music & Audio").
   - Add, edit, or remove skills and set popularity rankings.
4. **Disputes & Reports (`/admin/reports`)**:
   - Review reported users, spam, or broken barter agreements.
   - Mark reports as *Resolved*, *Dismissed*, or take action.

---

## 7. Environment Variables Reference

### Backend (`server/.env`)

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `NODE_ENV` | Yes | `development` | Set to `production` in live environments |
| `PORT` | Yes | `5000` | HTTP port the Express server listens on |
| `MONGODB_URI` | Yes | `mongodb://localhost:27017/skillswap` | MongoDB connection URI |
| `JWT_SECRET` | Yes | *Random 32+ char key* | Secret used to sign short-lived access tokens |
| `JWT_REFRESH_SECRET` | Yes | *Random 32+ char key* | Secret used to sign refresh tokens |
| `CLIENT_URL` | Yes | `http://localhost:5173` | Allowed frontend origin for CORS |
| `CLOUDINARY_CLOUD_NAME` | Optional | - | Cloudinary cloud name for lecture/resource uploads |
| `CLOUDINARY_API_KEY` | Optional | - | Cloudinary API Key |
| `CLOUDINARY_API_SECRET` | Optional | - | Cloudinary API Secret |
| `SMTP_HOST` | Optional | `smtp.mailtrap.io` | SMTP Server Host for emails |
| `SMTP_PORT` | Optional | `2525` | SMTP Server Port |
| `SMTP_USER` | Optional | - | SMTP Username |
| `SMTP_PASSWORD` | Optional | - | SMTP Password |
| `SMTP_FROM` | Optional | `SkillSwap <noreply@skillswap.com>` | Sender email header |
| `ZOOM_CLIENT_ID` | Optional | - | Zoom App OAuth Client ID |
| `ZOOM_CLIENT_SECRET` | Optional | - | Zoom App OAuth Secret |
| `ZOOM_REDIRECT_URI` | Optional | - | Zoom OAuth callback endpoint |
| `GOOGLE_CLIENT_ID` | Optional | - | Google OAuth Client ID for Meet |
| `GOOGLE_CLIENT_SECRET`| Optional | - | Google OAuth Secret |

### Frontend (`client/.env`)

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `VITE_API_URL` | Yes | `http://localhost:5000/api` | Base URL of the backend REST API |
| `VITE_SOCKET_URL` | Yes | `http://localhost:5000` | URL for Socket.IO WebSocket connections |

---

## 8. Production Deployment Guide

### Option A: Docker Deployment (Recommended for VPS / Cloud)

1. Ensure Docker & Docker Compose are installed on your server (Ubuntu 22.04 / 24.04).
2. Upload the project directory to your server:
   ```bash
   scp -r skillswap user@your-server-ip:/opt/skillswap
   ```
3. Update `server/.env` and `docker-compose.yml` with your production domain name (e.g., `https://skillswap.yourdomain.com`).
4. Build and start containers:
   ```bash
   cd /opt/skillswap
   docker compose up -d --build
   ```
5. Seed initial data (first time only):
   ```bash
   docker compose exec server npm run seed
   ```

### Option B: Cloud Hosting (Vercel + Render/Railway + MongoDB Atlas)

1. **Database**:
   - Create a free or paid cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
   - Get the connection string: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/skillswap?retryWrites=true&w=majority`.
2. **Backend (Render / Railway / Heroku)**:
   - Connect your GitHub repo and set Root Directory to `server`.
   - Set Build Command: `npm install && npm run build`
   - Set Start Command: `npm start`
   - Add the environment variables from Section 7.
3. **Frontend (Vercel / Netlify)**:
   - Connect your GitHub repo and set Root Directory to `client`.
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Set Environment Variables:
     - `VITE_API_URL`: `https://your-backend-service.onrender.com/api`
     - `VITE_SOCKET_URL`: `https://your-backend-service.onrender.com`

---

## 9. Database Maintenance & Backups

### Create a Database Backup
```bash
# Export MongoDB database to a backup folder
mongodump --uri="mongodb://localhost:27017/skillswap" --out="./backup-$(date +%Y-%m-%d)"
```

### Restore a Database Backup
```bash
# Restore from a previous dump
mongorestore --uri="mongodb://localhost:27017/skillswap" --drop "./backup-2026-08-21/skillswap"
```

---

## 10. Troubleshooting & FAQ

### Q1: The frontend cannot connect to the backend (CORS or Network Error)?
- Verify `CLIENT_URL` in `server/.env` matches your exact frontend URL (e.g. `http://localhost:5173` or `https://app.yourdomain.com`).
- Verify `VITE_API_URL` in `client/.env` points to the correct backend host.

### Q2: Socket.IO is disconnecting or failing handshake?
- Check that the auth token is present in local storage.
- If behind an Nginx reverse proxy, ensure WebSocket upgrade headers are enabled:
  ```nginx
  proxy_set_header Upgrade $http_upgrade;
  proxy_set_header Connection "upgrade";
  proxy_http_version 1.1;
  ```

### Q3: Video uploads or PDF resources fail to upload?
- If Cloudinary keys are empty, configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `server/.env`.
- For large videos (up to 100MB), adjust Nginx `client_max_body_size 100M;` if using a proxy.

---

🎉 **SkillSwap is now fully ready for client hand-off and production operation!**
