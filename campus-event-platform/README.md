# Campus Event Ticketing and Crowd Management Platform

B.Tech CSE Major Project · GLA University, Mathura · Group 289 · Session 2026–27

A campus-specific event booking platform: seat-map booking for indoor events,
zone-based booking for open-ground events, signed QR tickets and a gate
scanner for volunteers.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS, React Router, Axios (Vite) |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB Atlas with Mongoose |
| Deployment | Vercel (frontend), Render (backend) |

## Project structure

```
campus-event-platform/
├── backend/    Express + TypeScript API
├── frontend/   React + Vite app
└── docs/       Progress, API and schema documentation
```

## Running locally

Requirements: Node.js 20 or newer, a MongoDB Atlas cluster.

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env        # then put your Atlas connection string in .env
npm run dev                 # API on http://localhost:5000

# 2. Frontend (in a second terminal)
cd frontend
npm install
cp .env.example .env
npm run dev                 # App on http://localhost:5173
```

Open http://localhost:5173 – the System Status page should show both checks green.

## Current status

See [docs/PROGRESS.md](docs/PROGRESS.md) for what is implemented and what is planned.
