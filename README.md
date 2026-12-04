# Ananas

Marketing website for Ananas, a Sri Lankan pineapple brand by **Globura Pvt Ltd**.
Built as a three-tier web application: a React single-page frontend, an Express REST
API, and MongoDB for persistence.

---

## Tech stack

| Tier | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 3, Framer Motion, GSAP |
| UI utilities | shadcn/ui, Base UI, Lucide icons, React Hook Form, Zod |
| Backend | Node.js, Express 4, Mongoose 8, JWT auth, Zod validation |
| Database | MongoDB (Atlas or local) |
| Tooling | oxlint, Vitest, nodemon, concurrently |

---

## Project structure

```
.
├── ananas-web/
│   ├── frontend/            # Presentation tier (React + Vite)
│   │   ├── public/          # Static assets, images, video
│   │   └── src/
│   │       ├── components/  # Layout, sections, shared UI
│   │       ├── content/     # Site copy and data
│   │       ├── hooks/       # Reveal, reduced-motion helpers
│   │       ├── pages/       # Home, About, Services, Contact, NotFound
│   │       └── styles/      # Design tokens and component styles
│   ├── backend/             # Application tier (Express + Mongoose)
│   │   └── src/
│   │       ├── config/      # Database connection
│   │       ├── middleware/  # Auth, validation, error handling
│   │       ├── models/      # Admin, Variety, Inquiry, GalleryItem
│   │       ├── routes/      # REST endpoints
│   │       ├── seeds/       # Database seed script
│   │       └── utils/       # Mailer helpers
│   └── package.json         # Root workspace scripts
├── .gitignore
└── README.md
```

---

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- A MongoDB instance (local or Atlas)

---

## Getting started

### 1. Install dependencies

```bash
cd ananas-web
npm run install:all
```

Or per tier:

```bash
npm install --prefix frontend
npm install --prefix backend
```

### 2. Configure environment variables

```bash
# Backend
copy backend\.env.example backend\.env

# Frontend
copy frontend\.env.example frontend\.env
```

Fill in the values described in [Environment variables](#environment-variables).

### 3. Seed the database (first run)

```bash
cd backend
npm run seed
```

This creates the pineapple varieties and an admin account:

- **Email:** `admin@globura.lk`
- **Password:** `ChangeMe123!`

Change the password after the first login outside of local development.

### 4. Run the app

```bash
# From ananas-web/ - starts frontend (5173) and backend (5000)
npm run dev
```

Open <http://localhost:5173>.

---

## Available scripts

| Location | Script | Description |
| --- | --- | --- |
| `ananas-web/` | `npm run dev` | Run frontend and backend together |
| `ananas-web/` | `npm run install:all` | Install both tiers |
| `ananas-web/` | `npm run build` | Production build of the frontend |
| `frontend/` | `npm run dev` | Vite dev server |
| `frontend/` | `npm run build` | Vite production build |
| `frontend/` | `npm run preview` | Preview the production build |
| `frontend/` | `npm run lint` | Run oxlint |
| `backend/` | `npm run dev` | Start API with nodemon |
| `backend/` | `npm start` | Start API with Node |
| `backend/` | `npm run seed` | Seed varieties and admin user |

---

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/services` | Our Services |
| `/contact` | Contact Us |
| `*` | Not Found |

---

## API reference

Base URL: `http://localhost:5000`

| Method | Route | Access |
| --- | --- | --- |
| GET | `/api/health` | Public |
| POST | `/api/auth/login` | Public, returns JWT |
| POST | `/api/inquiries` | Public, rate-limited |
| GET | `/api/inquiries` | Admin (JWT) |
| PATCH | `/api/inquiries/:id` | Admin (JWT) |
| GET | `/api/varieties` | Public |
| POST | `/api/varieties` | Admin (JWT) |
| PUT | `/api/varieties/:id` | Admin (JWT) |
| DELETE | `/api/varieties/:id` | Admin (JWT) |

---

## Environment variables

### `backend/.env`

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string used to sign tokens |
| `EMAIL_FROM` | Address used to send inquiry notifications |
| `EMAIL_API_KEY` | App password for the sending mailbox |
| `CONTACT_TO_EMAIL` | Where inquiry emails are delivered |
| `CLIENT_URL` | Frontend origin allowed by CORS |
| `PORT` | API port (default `5000`) |

### `frontend/.env`

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend base URL (default `http://localhost:5000`) |

---

## Branching

| Branch | Purpose |
| --- | --- |
| `main` | Default branch. Stable, releasable state. |
| `frontend` | Frontend development and design work. |

Open a pull request from `frontend` into `main` when a change is ready.

---

## License

Proprietary. Copyright 2026 Globura Pvt Ltd. All rights reserved.
