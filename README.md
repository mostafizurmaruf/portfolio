# Portfolio

Next.js 16 portfolio. The editable home-page content
(projects, experience, about, contact) lives in MySQL via Prisma and is edited from the `/settings` admin panel.

## Setup

```bash
npm install                      # also runs `prisma generate`
cp .env.example .env             # then fill in DATABASE_URL
mysql -u root -p -e "CREATE DATABASE portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
npm run db:migrate               # create tables
npm run db:seed                  # fill with the initial content
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/settings — on first visit you create the admin
  account (email + password). Change them later under Settings → Account.

In production run `npm run db:deploy` instead of `db:migrate`.

## Deploy (cPanel, automatic)

Every push to `main` runs `.github/workflows/deploy.yml`: it builds on GitHub, runs
`prisma migrate deploy` through an SSH tunnel, rsyncs `.next/standalone/` to the server
and restarts the app (`tmp/restart.txt`).

One-time server setup (cPanel → **Setup Node.js App**): Node 20.9+, production mode,
application root = `APP_DIR`, startup file `server.js`, and add the env vars from
`.env.example` there. Don't use "Run NPM Install" — the build ships its own `node_modules`.

GitHub → Settings → Secrets and variables → Actions:

| Name | Kind | Value |
| --- | --- | --- |
| `SSH_HOST` | secret | server hostname |
| `SSH_PORT` | secret | SSH port (often `22` or `21098`) |
| `SSH_USER` | secret | cPanel username |
| `SSH_KEY` | secret | private key whose public key is authorized in cPanel → SSH Access |
| `APP_DIR` | secret | absolute app root, e.g. `/home/user/portfolio` |
| `DEPLOY_DATABASE_URL` | secret | production DB via the tunnel: `mysql://dbuser:pass@127.0.0.1:3307/dbname` |
| `NEXT_PUBLIC_SITE_URL` | variable | e.g. `https://example.com` |

## REST API

`GET` endpoints are public; every write needs the admin session cookie
(set by `POST /api/auth/login`; sessions are stored in the `Session` table). Bodies are JSON and validated with Zod
(`src/lib/validation.ts`); validation errors return `422` with per-field `details`.

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/auth/setup` | first run only: `{ "email", "password" }` → creates the admin |
| POST | `/api/auth/login` | `{ "email", "password" }` → sets session cookie |
| POST | `/api/auth/logout` | clears session |
| POST | `/api/uploads` | multipart `file` + `kind` (`image`: PNG/JPG/WEBP/GIF/AVIF/SVG ≤ 5 MB, or `pdf` ≤ 10 MB) → `{ "url" }`, served at `/uploads/:id` |
| GET / PUT | `/api/account` | `{ "email", "currentPassword", "newPassword"? }` → change login |
| GET / PUT | `/api/about` | about section |
| GET / PUT | `/api/contact` | email, WhatsApp, resume, location, social links |
| GET / POST | `/api/projects` | list / create project |
| GET / PUT / DELETE | `/api/projects/:id` | read / update / delete project |
| GET / POST | `/api/experiences` | list / create experience |
| GET / PUT / DELETE | `/api/experiences/:id` | read / update / delete experience |

## Claude Code (MCP)

`mcp/portfolio-server.mjs` is a dependency-free MCP server, registered in `.mcp.json`, that lets
Claude Code add, edit, list and delete projects through the REST API above, uploading cover
images from a local path or URL. With no cover given it makes one with headless Chrome
(`mcp/cover.mjs`): a screenshot of the project's live URL, or else a designed cover from its
title, tagline and tech. Set it up once:

```bash
cp .env.mcp.example .env.mcp     # gitignored: PORTFOLIO_URL, PORTFOLIO_EMAIL, PORTFOLIO_PASSWORD
```

Then restart Claude Code in this folder, approve the `portfolio` server, and ask e.g.
"add a project called X, cover ~/shots/x.png, built with Flutter".

## Layout

- `prisma/schema.prisma` — models: `About`, `Contact` (single row, id 1), `Project`, `Experience`, `Admin`, `Session`, `Upload` (images stored in MySQL)
- `prisma/seed.ts` — seeds from `src/lib/defaults.ts` and `src/data/*`
- `src/lib/` — Prisma client, data getters, auth, validation, API helpers
- `src/app/api/` — route handlers
- `src/app/settings/` — admin panel; `src/proxy.ts` redirects to login when signed out
