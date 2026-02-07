# SIH25039 - Ocean Hazard Platform (Expanded MVP)

This is a hackathon-ready expanded scaffold for the SIH25039 project.

## What is included
- Next.js frontend (app router) with mobile-first pages
- Firebase client setup (Firestore + Storage + Auth hooks)
- Cloud Function `verifyReport` that runs on new reports and calls OpenAI (placeholder)
- Map integration placeholder (Google Maps script) and realtime report listener
- Seed script to create demo reports

## Quick start
1. Copy `.env.example` to `.env.local` and fill values.
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`
4. (Optional) Seed demo data: `npm run seed`

## Deploy
- Deploy frontend to Vercel or Netlify (set env vars there)
- Deploy Firebase functions with `firebase deploy --only functions`

Note: Replace API keys and service account credentials before deploying.
