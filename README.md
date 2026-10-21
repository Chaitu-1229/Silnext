# Silnext

A clean full-stack web platform with a React frontend and TypeScript backend.

## Structure

- `frontend` - React, Vite, and TypeScript web application
- `backend` - Express and TypeScript API
- `shared` - Types shared between frontend and backend

## Getting started

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the API runs on `http://localhost:4000`.

Copy `backend/.env.example` to `backend/.env` before adding environment-specific settings. The API health check is available at `GET /api/health`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
