# Deployment Guide

This application is a full-stack React + Express application. It requires a Node.js environment to run.

## Prerequisites

- Node.js 18+
- npm or yarn

## Local Setup

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Set up environment variables:
    - Copy `.env.example` to `.env`
    - Fill in your API keys (Gemini, Stripe, etc.)

3.  Start the development server:
    ```bash
    npm run dev
    ```

## Production Deployment

Since this app uses a custom Express server (`server.ts`) for API routes and database access, it **cannot** be deployed as a static site (e.g., Vercel static, Netlify static). You must use a Node.js hosting provider.

### Recommended Providers

- **Render** (Web Service)
- **Railway**
- **Fly.io**
- **Heroku**
- **DigitalOcean App Platform**

### Deployment Steps (General)

1.  **Build Command:** `npm run build`
    - This compiles the React frontend to static files in `dist/`.

2.  **Start Command:** `npm start`
    - This runs `tsx server.ts`, which serves the API and the static frontend.

3.  **Environment Variables (CRITICAL):**
    - **GEMINI_API_KEY**: Required for AI features. Get it from [Google AI Studio](https://aistudio.google.com/).
    - **NODE_ENV**: Set to `production`.
    - **STRIPE_SECRET_KEY**: (Optional) For payments.
    - **JWT_SECRET**: (Optional) For secure sessions.

    *If you don't set GEMINI_API_KEY, the app will load but AI generation will fail.*

### Database Note

This app uses **SQLite** (`snaplist.db`) by default.
- **Persistent Storage:** If you deploy to a container that resets (like Heroku or Render's free tier), your database will be wiped on every deploy/restart.
- **Production Solution:** For a real production app, you should switch `db.ts` to use PostgreSQL or MySQL (e.g., using `pg` or `mysql2` packages) and provide a `DATABASE_URL` environment variable.

### Vercel Deployment

If you really want to use Vercel, you must configure `server.ts` to be a Serverless Function, which requires code changes. The current setup is designed for a long-running Node.js process.
