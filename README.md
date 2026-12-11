# Pujith-Portfolio

Personal AI/ML Engineer & Full-Stack Developer portfolio for **Pujith Amar Sunkavalli**, built with React, TypeScript, Tailwind CSS, Drizzle ORM, Supabase PostgreSQL, and deployed on Cloudflare Workers.

**Live Site:** https://sunkavalli.pujiths.workers.dev

---

## Features

- **Hero (`#hero`)** — Minimalist dark-mode introduction with quick navigation to projects and contact.
- **01. System Architecture (`#about`)** — Developer overview and categorized skills matrix across AI & Machine Learning, Backend Systems, Frontend Engineering, and Data Science.
- **02. Deployed Models (`#projects`)** — Database-backed AI/ML & Big Data project cards with an interactive detail modal (`Problem Statement`, `Methodology`, `Impact & Results`, `Technical Stack`, `My Role`, GitHub repository link, and Live Demo link).
- **03. Knowledge Base (`#resources`)** — Curated research papers, courses, platforms, and references grouped by category from PostgreSQL.
- **04. Establish Connection (`#contact`)** — Contact info, Social Graph links (GitHub, LinkedIn, Instagram), downloadable resume (`/resume.pdf`), and a Zod-validated contact form that persists inquiries to Supabase PostgreSQL and sends email notifications via Resend.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI), Framer Motion, TanStack Query, Wouter, React Hook Form, Zod
- **Edge / Backend:** Cloudflare Workers (`server/worker.ts` + `@cloudflare/vite-plugin`), Express (`server/index.ts` for local development)
- **Database & ORM:** Supabase PostgreSQL, Drizzle ORM, `pg` (`node-postgres`), Cloudflare Hyperdrive
- **Email Notifications:** Resend HTTPS API (`server/email.ts`)

---

## Project Structure

```text
Portifolio/
├── index.html                   # Vite HTML entry point
├── cloudflare.config.ts         # Cloudflare Workers + Hyperdrive + Assets config
├── drizzle.config.ts            # Drizzle Kit PostgreSQL configuration
├── vite.config.ts               # Vite + React + Cloudflare Vite plugin config
├── package.json
├── client/
│   ├── public/
│   │   ├── favicon.png
│   │   ├── logo.png
│   │   └── resume.pdf           # Served at /resume.pdf
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       ├── components/          # Hero, About, Projects, ProjectDialog, Resources, Contact, Navbar, ui/
│       ├── hooks/               # React Query hooks for projects, resources, messages
│       ├── lib/                 # Query client & utilities
│       └── pages/               # Home & 404 pages
├── server/
│   ├── worker.ts                # Cloudflare Worker fetch handler (/api/* + static assets)
│   ├── index.ts                 # Local Express server (port 3002)
│   ├── routes.ts                # Express API routes & database seed logic
│   ├── storage.ts               # Drizzle database queries
│   ├── email.ts                 # Resend contact email notification helper
│   ├── db.ts                    # PostgreSQL connection pool
│   ├── static.ts                # Express production static file server
│   └── vite.ts                  # Express Vite dev middleware
├── shared/
│   ├── schema.ts                # Drizzle tables & Zod validation schemas
│   └── routes.ts                # Typed API route definitions
└── script/
    └── build.ts                 # Node/Express production bundler
```

---

## Environment Variables

Create a `.env` file in the project root (ignored by Git):

```env
DATABASE_URL=postgresql://postgres.<project-ref>:<password>@<pooler-host>:5432/postgres
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Optional overrides:
- `CONTACT_NOTIFY_EMAIL` — Recipient email for contact form notifications (defaults to `pujithamar@gmail.com`)
- `RESEND_FROM_EMAIL` — Verified sender address for Resend (defaults to `Portfolio Contact <onboarding@resend.dev>`)

---

## Getting Started (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Push database schema to PostgreSQL:**
   ```bash
   npm run db:push
   ```

3. **Run local Express + Vite dev server (`http://localhost:3002`):**
   ```bash
   npm run dev
   ```
   *(On first startup against an empty database, `server/routes.ts` seeds the initial `projects` and `resources` tables.)*

4. **Type-check:**
   ```bash
   npm run check
   ```

---

## Deployment (Cloudflare Workers)

1. **Build Worker + Static Assets:**
   ```bash
   cf build
   ```

2. **Deploy with secrets from `.env`:**
   ```bash
   cf deploy --secrets-file .env
   ```

---

## Author & License

- **Author:** Pujith Amar Sunkavalli ([GitHub](https://github.com/PujithAmar) · [LinkedIn](https://www.linkedin.com/in/pujithamar))
- **License:** MIT
