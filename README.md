<div align="center">

<img src="https://img.shields.io/badge/Node.js-18-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/JWT-Auth-F7B93E?style=for-the-badge&logo=jsonwebtokens&logoColor=black" />
<img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />

<br /><br />

# 🔐 Cam2Drive — Auth Backend
### Node.js + Express + JWT + MongoDB

> Authentication & user management service for the Cam2Drive intelligent surveillance platform.  
> Handles all auth flows, session management, OTP password reset, and user data access.

<br />

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Architecture Overview](#-architecture-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Related Repositories](#-related-repositories)
- [Team](#-team)

---

## 🧠 About

This is the **authentication and user management backend** for the Cam2Drive SaaS platform. It is one of two backend services in a split-backend architecture — responsible exclusively for:

- Authenticating users and issuing **JWT tokens**
- Managing **user sessions and roles**
- Handling **OTP-based password reset** via email
- Serving as the gateway for protected data access

All AI processing (video analysis, YOLOv8, heatmaps) is handled by a separate **FastAPI service**.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────┐
│           React Frontend (Cam2Drive UI)          │
└──────────┬──────────────────┬────────────────────┘
           │                  │
           ▼                  ▼
┌──────────────────┐  ┌────────────────────────────┐
│   THIS SERVICE   │  │     FastAPI Backend (AI)    │
│  Node.js/Express │  │  YOLOv8 · OpenCV · Python  │
│  Auth · Users    │  │  Video · Plates · Heatmaps  │
│  JWT · OTP       │  │                             │
└────────┬─────────┘  └────────────┬───────────────┘
         │                         │
         └────────────┬────────────┘
                      ▼
               ┌─────────────┐
               │   MongoDB   │
               │  (shared)   │
               └─────────────┘
```

---

## ✨ Features

- **JWT Authentication** — Stateless token-based auth with secure signing
- **User Login / Logout** — Credential validation and session handling
- **OTP Password Reset** — Time-limited one-time password sent via email
- **Role-based Access** — User roles stored and enforced per request
- **Protected Routes** — Middleware validates JWT on every secured endpoint
- **Email Service** — Transactional emails via `emailService.js`
- **MongoDB Integration** — Persistent user storage with Mongoose models
- **Session Management** — Configurable sessions via `session.js`
- **Clean Architecture** — Separated config / controllers / models / repositories / routes / services

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Runtime | Node.js 18+ |
| Framework | Express.js |
| Authentication | JSON Web Tokens (JWT) |
| Database | MongoDB |
| ODM | Mongoose |
| Email | Nodemailer *(or equivalent)* |
| Session | express-session |
| Environment | dotenv |
| Dev Tool | Nodemon |

---

## 📁 Project Structure

```
CAM2DRIVE-BACKEND/
├── src/
│   ├── config/
│   │   ├── database.js          ← MongoDB connection setup
│   │   └── session.js           ← Express session configuration
│   ├── controllers/
│   │   └── UserController.js    ← Request handlers (login, reset, etc.)
│   ├── models/
│   │   └── User.js              ← Mongoose user schema & model
│   ├── repositories/            ← Data access layer (DB queries)
│   ├── routes/
│   │   └── UserRoutes.js        ← Route definitions & middleware binding
│   └── services/
│       ├── emailService.js      ← OTP email sending logic
│       └── UserService.js       ← Business logic (auth, OTP, JWT)
├── .env                         ← Environment variables (not committed)
├── .gitignore
├── index.js                     ← App entry point — Express server init
├── package.json
└── package-lock.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `>= 18.x`
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI
- An SMTP email account for OTP sending (Gmail, Mailtrap, etc.)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/cam2drive-backend-node.git
cd cam2drive-backend-node

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in your values (see Environment Variables below)

# Start the development server
npm run dev
```

The server runs at **http://localhost:5000**

---

## 🔑 Environment Variables

Create a `.env` file at the root of the project:

```env
# Server
PORT=5000

# MongoDB
MONGO_URI=mongodb://localhost:27017/cam2drive

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Session
SESSION_SECRET=your_session_secret

# Email (for OTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:5173
```

---

## 📡 API Endpoints

Base URL: `http://localhost:5000`

### Auth Routes — `/api/auth`

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | ❌ | Login with email & password → returns JWT |
| `POST` | `/api/auth/logout` | ✅ | Invalidate session & clear token |
| `POST` | `/api/auth/reset-password` | ❌ | Send OTP to user's email |
| `POST` | `/api/auth/confirm-reset` | ❌ | Verify OTP and set new password |

### User Routes — `/api/users`

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/users/me` | ✅ | Get current authenticated user profile |

### Request & Response Examples

**POST `/api/auth/login`**
```json
// Request body
{
  "email": "user@example.com",
  "password": "yourpassword"
}

// Response 200
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "email": "user@example.com",
    "role": "admin"
  }
}
```

**POST `/api/auth/reset-password`**
```json
// Request body
{
  "email": "user@example.com"
}

// Response 200
{
  "message": "OTP sent to your email"
}
```

**POST `/api/auth/confirm-reset`**
```json
// Request body
{
  "email": "user@example.com",
  "otp": "482910",
  "newPassword": "newpassword123"
}

// Response 200
{
  "message": "Password updated successfully"
}
```

---

## 🔒 Authentication Flow

```
Client                    Node.js Backend              MongoDB
  │                             │                          │
  │── POST /auth/login ────────>│                          │
  │                             │── Find user by email ───>│
  │                             │<── User document ────────│
  │                             │── Verify password        │
  │                             │── Sign JWT               │
  │<── { token, user } ────────│                          │
  │                             │                          │
  │── GET /users/me ───────────>│                          │
  │   Authorization: Bearer ... │                          │
  │                             │── Verify JWT middleware  │
  │                             │── Find user by ID ──────>│
  │<── { user profile } ───────│<── User document ────────│
```

---

## 🔗 Related Repositories

| Repo | Description |
|---|---|
| [cam2drive-frontend](#) | React + TypeScript — Dashboard UI |
| [cam2drive-backend-node](#) | ← You are here |
| [cam2drive-backend-ai](#) | FastAPI + Python — YOLOv8 AI processing |

---

## 👥 Team

| Name | Role |
|---|---|
| **Ali Ghoul** | Full-stack Developer |
| **Mohamed Ali Jemmali** | Full-stack Developer |

**Academic Supervisor:** Mr. Ramzi Haj Said — ISET Mahdia  
**Company Supervisor:** Mme. Oumayma Ben Amor — ACOBA  
**Institution:** Institut Supérieur des Études Technologiques de Mahdia (ISETMA)  
**Academic Year:** 2024–2025

---

<div align="center">

Made by Mohamed Ali Jemmali · ISETMA 2024–2025

</div>
