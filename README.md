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

The contact form sends submissions through Resend. Configure `RESEND_API_KEY` and a sender address verified with Resend in the backend environment. `CONTACT_TO_EMAIL` is currently set to the temporary test inbox in the example environment file; replace it with the company inbox when ready.

## Deploying to Vercel

Import the repository into Vercel with the repository root as the project root. The root `vercel.json` builds the frontend into `frontend/dist`, while `api/contact.ts` and `api/health.ts` expose the Express API as Vercel Functions on the same domain. Leave `VITE_API_URL` unset in Vercel so the frontend calls `/api` on that domain.

Add these environment variables in the Vercel project settings for Production and Preview:

- `RESEND_API_KEY` - Resend API key (keep it server-side).
- `CONTACT_TO_EMAIL` - current recipient; change to the company inbox when ready.
- `CONTACT_FROM_EMAIL` - sender address verified with Resend.

For local development, keep using `backend/.env` and `frontend/.env` as described above. If deploying the backend separately instead, set `VITE_API_URL` to its public URL and `CLIENT_ORIGIN` to the frontend origin.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
