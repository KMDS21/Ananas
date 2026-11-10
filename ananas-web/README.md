# Ananas Web — Globura Pvt Ltd

**Sri Lankan pineapple brand website.** Built on a 3-tier MERN architecture.

```
ananas-web/
├── frontend/   ← Presentation Tier  (React + Vite + Tailwind + Framer Motion)
├── backend/    ← Application Tier   (Node.js + Express + Mongoose + Zod)
└── Database    ← Data Tier          (MongoDB Atlas or local)
```

---

## Quick start

### 1. Install dependencies

```bash
# From ananas-web/
npm run install:all
```

Or individually:
```bash
npm install --prefix frontend
npm install --prefix backend
```

### 2. Configure environment variables

```bash
# Backend
copy backend\.env.example backend\.env
# Edit MONGODB_URI, JWT_SECRET, EMAIL_FROM, EMAIL_API_KEY, CONTACT_TO_EMAIL

# Frontend
copy frontend\.env.example frontend\.env
# Edit VITE_API_URL if backend runs on a different port
```

### 3. Seed the database (first run)

```bash
cd backend
npm run seed
```

Creates 3 pineapple varieties and an admin account: `admin@globura.lk / ChangeMe123!`

### 4. Run both tiers

```bash
# From ananas-web/ — starts frontend (port 5173) + backend (port 5000)
npm run dev
```

---

## API — Application Tier

| Method | Route | Access |
|---|---|---|
| GET  | `/api/health` | Public |
| POST | `/api/inquiries` | Public (rate-limited) |
| GET  | `/api/inquiries` | Admin (JWT) |
| PATCH | `/api/inquiries/:id` | Admin (JWT) |
| GET  | `/api/varieties` | Public |
| POST / PUT / DELETE | `/api/varieties` | Admin (JWT) |
| POST | `/api/auth/login` | Public → returns JWT |

---

## Environment variables

### `backend/.env`

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string for signing tokens |
| `EMAIL_FROM` | Gmail address used to send emails |
| `EMAIL_API_KEY` | Gmail app password |
| `CONTACT_TO_EMAIL` | Where inquiry emails are delivered |
| `CLIENT_URL` | Frontend origin for CORS (`http://localhost:5173`) |
| `PORT` | Backend port (default: 5000) |

### `frontend/.env`

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL (`http://localhost:5000`) |

---

## Build phases

| Phase | Status |
|---|---|
| 0 — Scaffold & tokens | ✅ Done |
| 1 — Static pages & glass UI | ✅ Done |
| 2 — Framer Motion + GSAP animations | ⏳ Next |
| 3 — Inquiry form, API, email | ⏳ Pending |
| 4 — Gallery, lightbox | ⏳ Pending |
| 5 — SEO, accessibility, performance | ⏳ Pending |
| 6 — Handover | ⏳ Pending |

---

© 2026 Globura Pvt Ltd — Anans is a Globura brand.

