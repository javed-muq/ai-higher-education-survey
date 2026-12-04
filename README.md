# AI Technology Use in Higher Education Survey — University of Gujrat

Full-stack research questionnaire and analytics portal built for the **Department of Statistics, University of Gujrat** (*"AI Technology Use in Higher Education Institutions of Punjab, Pakistan: An Integrated Model of Personality, Institutional Culture, and Technological Factors"*).

## Features

- **Consent & Participant Information**: 5-point consent verification and study details.
- **Sections A–F**: Demographics, Ten-Item Personality Inventory (TIPI), Organizational Culture Assessment Instrument (OCAI 100-point constant-sum), UTAUT Technological Factors & Behavioral Intention, and Trust in AI.
- **Protected Researcher Portal**: Server-verified authentication guarding survey submissions, analytics, record deletion, and SPSS/CSV dataset export.

---

## Uploading to GitHub

1. Create a new repository on GitHub (public or private).
2. Do **not** upload `node_modules/`, `dist/`, `.env*`, or `data/*.json` (these are already excluded in `.gitignore`).
3. Upload the project files via GitHub web upload or Git CLI:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: UOG AI Survey App"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

---

## Publishing as a Public Website

Because this app saves survey responses and enforces server-side Researcher Portal login via an Express backend (`server.ts`), it requires a **Node.js host** (static-only GitHub Pages cannot run the backend API).

### Option A: Deploy from GitHub to Render (Recommended)

1. Sign in at [render.com](https://render.com) with your GitHub account.
2. Click **New +** -> **Blueprint** (uses the included `render.yaml`) or **Web Service** and select your GitHub repository.
3. Verify settings:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
4. Set Environment Variables in the Render dashboard:
   - `NODE_ENV` = `production`
   - `RESEARCHER_USERNAME` = your chosen researcher username
   - `RESEARCHER_PASSWORD` = your chosen researcher password
   - `SESSION_SECRET` = any random secret string
5. Deploy — Render gives you a public `https://...onrender.com` URL that anyone can open to fill out the survey, while the Researcher Portal stays password-protected.

> **Persistence Tip**: On ephemeral hosts, attach a persistent disk (e.g., mounted at `/var/data`) and set `DATA_DIR=/var/data` so survey responses are retained across restarts/redeploys.

### Option B: Run Locally

```bash
npm install
npm run build
NODE_ENV=production npm start
```
Open `http://localhost:3000`.
