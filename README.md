# VLSI Portfolio — Full Stack

A production-ready personal portfolio for a VLSI-focused Electronics Engineering student.
**Stack:** React (Vite) + Tailwind CSS + Framer Motion · Node.js + Express · MongoDB Atlas

---

## Project Structure

```
vlsi-portfolio/
├── frontend/          ← React app (deploy to Vercel)
└── backend/           ← Express API (deploy to Render or Railway)
```

---

## Quick Start (Local Development)

### 1. MongoDB Atlas Setup
1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a **free M0 cluster**
3. Create a database user (username + password)
4. Whitelist IP: `0.0.0.0/0` (for development; restrict in production)
5. Copy the **Connection String** (looks like `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/`)

### 2. Backend Setup

```bash
cd backend
npm install

# Copy and fill in env
cp .env.example .env
# Edit .env with your MONGO_URI

# Seed sample data
node seed.js

# Start server
npm run dev
# API runs at http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Copy and fill in env
cp .env.example .env
# For local dev, leave VITE_API_URL empty (proxy handles it via vite.config.js)

npm run dev
# App runs at http://localhost:5173
```

---

## Deployment on Vercel

### Deploy Backend to Vercel

1. Push the `backend/` folder (or the whole repo) to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `backend`
4. Add Environment Variables:
   - `MONGO_URI` → your MongoDB Atlas connection string
   - `FRONTEND_URL` → your frontend Vercel URL (after deploying frontend)
5. Deploy → copy the backend URL (e.g., `https://vlsi-backend.vercel.app`)

### Deploy Frontend to Vercel

1. Go to Vercel → New Project → Import same repo
2. Set **Root Directory** to `frontend`
3. Add Environment Variables:
   - `VITE_API_URL` → your backend Vercel URL from above
4. Deploy → your portfolio is live!

> **Note:** Alternatively, deploy backend to [Render.com](https://render.com) (free tier, always-on) for better reliability.

---

## Customization Checklist

### Required (before going live)

- [ ] **`frontend/src/components/Hero.jsx`** — Change `Your Name` to your actual name
- [ ] **`frontend/src/components/About.jsx`** — Update bio, stats, and profile photo URL
- [ ] **`frontend/src/components/About.jsx`** — Replace placeholder image with your actual photo
- [ ] **`frontend/src/components/Contact.jsx`** — Update email, LinkedIn, and GitHub links
- [ ] **`frontend/src/components/Hobbies.jsx`** — Customize hobbies list

### Data (via MongoDB after seeding)

Use MongoDB Atlas Data Explorer or MongoDB Compass to edit:
- **Projects** — title, description, imageUrl (upload to Cloudinary/S3), reportUrl (PDF link)
- **Skills** — name, level (Beginner/Intermediate/Advanced/Expert), category
- **Certifications** — name, issuer, date, link
- **Courses** — title, provider
- **Achievements** — title, description

> Tip: Use [MongoDB Compass](https://www.mongodb.com/products/tools/compass) (free desktop GUI) to manage your data easily.

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/projects | All projects |
| GET | /api/skills | All skills (sorted by category) |
| GET | /api/certifications | All certifications |
| GET | /api/courses | All courses |
| GET | /api/achievements | All achievements |

---

## Tech Decisions

| Choice | Reason |
|--------|--------|
| Vite | Fastest dev server, instant HMR |
| Tailwind CSS | Utility-first, easy dark theme |
| Framer Motion | Production-grade React animations |
| MongoDB Atlas | Free tier, scalable, JSON-native |
| No admin panel | Use MongoDB Atlas UI or Compass directly |
| No auth | Read-only public portfolio |

---

## Adding Your Profile Photo

1. Upload your photo to [Cloudinary](https://cloudinary.com) (free) or [ImgBB](https://imgbb.com)
2. Copy the direct image URL
3. Replace the `src` in `frontend/src/components/About.jsx`:
   ```jsx
   <img src="YOUR_PHOTO_URL_HERE" alt="Profile" ... />
   ```

---

## Contact Form (Optional Backend)

The contact form currently logs to console. To make it functional:

**Option A — Formspree (easiest, free):**
```jsx
// In Contact.jsx, change form action:
<form onSubmit={e => { e.preventDefault(); /* use fetch to formspree */ }}>
// Add: fetch('https://formspree.io/f/YOUR_ID', { method:'POST', body: new FormData(e.target) })
```

**Option B — EmailJS:**
Install `emailjs-com` and follow their React guide.

---

## License

MIT — free to use and customize.
