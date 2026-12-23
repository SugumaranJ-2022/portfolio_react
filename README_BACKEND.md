# Backend & Email API Guide

This portfolio includes a **zero-dependency Node backend** (`server/index.js`) and a **Vercel Serverless Function** (`api/contact.js`) sharing the same validation, rate limiting, honeypot spam protection, and email delivery logic (`server/contactHandler.js`).

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check server status and active email provider |
| `POST` | `/api/contact` | Validate, rate-limit, and deliver contact form messages |
| `GET` | `/api/messages` | Local dev inbox (requires `x-admin-token` matching `ADMIN_TOKEN`) |

## Local Development

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Start the app:
   ```bash
   npm run dev
   ```
   The Vite dev server automatically mounts `/api/health` and `/api/contact` using `server/contactHandler.js`, so contact form submissions work immediately in a single terminal!

   *(Optional)* To run the standalone Node API server separately on port `5000` (including the token-protected `GET /api/messages` inbox):
   ```bash
   npm run server
   ```

### Email Providers
- **No key set (dev mode)**: Messages are validated and saved locally to `server/messages.json` (git-ignored).
- **Resend (recommended)**: Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env` (or Vercel Environment Variables).
- **Web3Forms**: Set `WEB3FORMS_ACCESS_KEY` in `.env` (or Vercel Environment Variables).

## Netlify Deployment (`sugumaranj.netlify.app`)

`netlify.toml` routes `/api/contact` and `/api/health` to `netlify/functions/contact.js` and `netlify/functions/health.js`.
1. Open your Netlify dashboard → **Site configuration → Environment variables**.
2. Add either:
   - `WEB3FORMS_ACCESS_KEY` *(easiest for Gmail forwarding)*, **or**
   - `RESEND_API_KEY` (plus optional `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`).
3. Trigger a redeploy (or push to `main`). You can verify it's live by visiting `/api/health`.

## Vercel Deployment

`api/contact.js` works automatically as a Vercel Serverless Function. Add `RESEND_API_KEY` (or `WEB3FORMS_ACCESS_KEY`) in your Vercel project **Settings -> Environment Variables**, then redeploy.
