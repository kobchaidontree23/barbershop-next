# Sharp & Co. — Barbershop (Next.js full-stack)

A full-stack barbershop website with online booking and a staff dashboard, backed by a
**real server API** so bookings are shared across all devices (customers book from their
phones, staff see everything in one dashboard).

Built with **Next.js 15 (App Router) + TypeScript**. Bookings are stored server-side in a
JSON file (`data/bookings.json`) — no database server to install. Swap `lib/store.ts` for
a real database (Postgres, etc.) when you're ready to scale.

## ▶️ Run it

```bash
npm install      # first time only (already done)
npm run dev      # start the dev server
```

Then open **http://localhost:3000**.

To build for production:

```bash
npm run build
npm run start
```

> If `npm` isn't recognized in your terminal, close and reopen it (so Windows picks up
> Node on your PATH), or use the full path: `"C:\Program Files\nodejs\npm.cmd" run dev`.

## 📄 Pages

| Route | What it is |
|-------|-----------|
| `/`         | Home — hero, highlights, services & team |
| `/about`    | Shop profile — story, team, hours, location |
| `/services` | Full service menu with prices |
| `/booking`  | Online booking with **live availability** (no double-booking) |
| `/gallery`  | Photo gallery |
| `/contact`  | Contact info, map, message form |
| `/admin`    | Staff dashboard (login required) |

## 🔐 Staff dashboard

Go to `/admin` and log in. Default password: **`admin123`**.

Change it by creating a `.env` file in this folder:

```
ADMIN_PASSWORD=your-strong-password
```

## 🔌 API routes

| Method | Route | Access | Purpose |
|--------|-------|--------|---------|
| GET  | `/api/availability?date=&barber=` | public | Free/taken time slots |
| POST | `/api/bookings` | public | Create a booking |
| GET  | `/api/bookings` | admin  | List all bookings |
| PATCH| `/api/bookings/:id` | admin | Confirm / cancel |
| DELETE| `/api/bookings/:id` | admin | Delete |
| POST | `/api/login` | public | Staff login (sets cookie) |

## ✏️ Customize

- **Shop info, services, barbers, time slots** → `lib/data.ts`
- **Theme / colors** → `app/globals.css` (`:root` variables at the top)
- **Photos** → image URLs in `app/page.tsx`, `app/about/page.tsx`, `app/gallery/page.tsx`

## 📁 Structure

```
barbershop-next/
├─ app/
│  ├─ layout.tsx          # shared shell (nav + footer)
│  ├─ globals.css         # theme + styling
│  ├─ page.tsx            # Home
│  ├─ about/ services/ gallery/ contact/ booking/ admin/   # pages
│  ├─ components/         # Navbar, Footer
│  └─ api/                # bookings, availability, login
├─ lib/
│  ├─ data.ts             # shop info, services, barbers  ← edit me
│  ├─ store.ts            # server-side booking storage
│  ├─ types.ts            # Booking type
│  └─ auth.ts             # admin cookie gate
└─ data/bookings.json     # created automatically at runtime
```

## 🚀 Deploying to Vercel (with free Postgres)

This app is deploy-ready. In production it automatically uses **Postgres** for storage
(when `POSTGRES_URL` is set); locally it uses a JSON file. No code changes needed.

### 1. Push this project to GitHub
```bash
git init
git add .
git commit -m "Barbershop booking app"
git branch -M main
git remote add origin https://github.com/<your-username>/barbershop-next.git
git push -u origin main
```
(If you don't have a repo yet, create an empty one at https://github.com/new first.)

### 2. Import into Vercel
1. Go to https://vercel.com and sign in with GitHub (free).
2. **Add New… → Project**, pick your `barbershop-next` repo, click **Import**.
3. Framework preset auto-detects **Next.js**. Leave defaults. Don't deploy yet — add a database first (step 3).

### 3. Add a free Postgres database
1. In your Vercel project, open the **Storage** tab → **Create Database** → **Postgres** → follow the prompts (free Hobby tier).
2. Connect it to the project. Vercel automatically adds the `POSTGRES_URL` environment
   variable — that's all the app needs. The `bookings` table is created on first use.

### 4. Set the admin password
In the project's **Settings → Environment Variables**, add:
```
ADMIN_PASSWORD = your-strong-password
```

### 5. Deploy
Click **Deploy**. When it finishes you'll get a live URL like
`https://barbershop-next.vercel.app`. Every future `git push` auto-deploys.

### Local dev against the same database (optional)
Copy `.env.example` to `.env.local` and paste your `POSTGRES_URL` (from the Vercel
Storage tab → `.env.local` snippet). Without it, local dev just uses the JSON file.
