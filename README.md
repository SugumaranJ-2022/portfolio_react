# Sugumaran J — Developer Portfolio

A responsive, full-stack developer portfolio built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, and a **zero-dependency Node / Vercel Serverless Email API**.

## Features

- **Fully Responsive Design** — Tuned for mobile (`320px+`), tablet (`641px–1023px`), and desktop (`1024px+`) with dual **Light / Dark** themes persisted in `localStorage`.
- **Interactive Navigation** — Floating frosted mobile navbar with backdrop dim, scroll-spy active highlighting, top **scroll progress bar**, and full browser **Back / Forward** history navigation across sections.
- **Dynamic Data Layer** — All profile details, skills, projects, experience, education, certifications, and achievements are centralized in `src/data/portfolioData.js` with live synced counters across Hero, About, and Achievements.
- **Projects + Detail Modal** — Category filter tabs (`All`, `Frontend`, `Full Stack / Backend`, `Python / AI`) and an animated **Project Detail Modal**.
- **Image Lightbox Preview** — Click any image-based certificate or achievement preview to view it in a full-resolution modal (PDFs open in a new tab).
- **Real Backend & Email API** — Contact form powered by `POST /api/contact` with server-side validation, IP rate limiting, honeypot spam protection, copy-to-clipboard buttons, toast notifications, and a `mailto:` fallback.
  - Supports **Resend**, **Web3Forms**, or automatic local dev persistence (`server/messages.json`).
  - Works seamlessly inside `npm run dev`, standalone via `npm run server`, and on **Vercel** via `api/contact.js`.

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, Framer Motion 11
- **Backend / API:** Node.js (zero-dependency `http` + `fetch`), Vercel Serverless Functions
- **Assets:** Local `public/data/` images (optimized WebP), icons, and PDFs

## Getting Started

```bash
# Install dependencies
npm install

# Optional: configure live email delivery
cp .env.example .env

# Start development server (includes embedded /api/contact handler)
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

For full backend and email provider setup (Resend / Web3Forms / Vercel), see [`README_BACKEND.md`](./README_BACKEND.md).
