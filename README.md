# TechCiko Hospital ERP — Demo

A working Hospital Management System demo: Dashboard, Patients (with full medical-history intake), Appointments, Doctors, Lab & Diagnostics, Wards & Beds (with real manual bed assignment), OT Scheduling, Pharmacy, Ambulance, Billing (auto-generated invoices), Staff & HR, Reports, Departments, and Settings.

Built with React + Vite. No backend required to run it — see the note on data storage below.

---

## Run it locally

You'll need [Node.js](https://nodejs.org) installed (version 18 or newer).

```bash
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

---

## Deploy to GitHub + Vercel

### 1. Push this project to GitHub

If you haven't already, create a new repository on [github.com](https://github.com/new), then in this folder run:

```bash
git init
git add .
git commit -m "Initial commit — TechCiko Hospital ERP demo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

(Replace the URL with the one GitHub gives you when you create the repo.)

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up / log in (free tier is enough for this).
2. Click **"Add New" → "Project"**.
3. Choose **"Import Git Repository"** and select the repo you just pushed.
4. Vercel auto-detects this as a **Vite** project — leave the default build settings as-is (Build Command: `npm run build`, Output Directory: `dist`).
5. Click **Deploy**.

A couple minutes later you'll have a live URL like `your-project.vercel.app`.

### 3. Connect your own domain (optional)

In the Vercel project → **Settings → Domains**, add something like `hospital-demo.techciko.com`. Vercel will give you a DNS record to add wherever your domain's nameservers are managed (e.g. Cloudflare, GoDaddy) — usually a CNAME record. Once that propagates (10–30 minutes), your custom domain points at the live app.

---

## Logging in

There's no real password system — this is a demo. Pick an account from the login screen; every account's PIN is **1234**. Admin can add/remove accounts and reset PINs from Settings → Staff Accounts.

---

## Important: how data storage works here

This demo was originally built inside a Claude.ai artifact, which provides its own built-in persistent storage automatically. That API doesn't exist in a normal deployed website, so `src/storagePolyfill.js` replaces it with the browser's built-in `localStorage`, using the exact same method names — nothing else in the app had to change.

**What this means in practice:**
- Data persists across page refreshes and browser restarts. ✅
- Data does **NOT** sync between different computers or different people's browsers. Each device keeps its own separate copy. If two receptionists use this on two different computers, they will not see each other's changes.

This is fine for demoing to a client on one laptop. It is **not** fine for actual multi-staff daily use — that requires a real shared database (e.g. Supabase or Firebase), which is a separate, larger project (real backend, real authentication, real payment processing). Ask if you want that scoped out.

---

## What's real vs. simulated in this demo

**Real and functional:**
- Full patient registration with medical history intake
- Auto-generated invoices — booking a consultation, ordering a lab test, dispensing medicine, or admitting a patient all append real charges automatically
- Manual bed assignment in Wards & Beds, with actual persisted bed-to-patient mapping
- Doctor-specific data scoping — each doctor only sees their own patients, appointments, and lab orders
- Doctors can write prescriptions, log vitals, and add clinical notes
- Real browser print-to-PDF for invoices

**Simulated (clearly labeled in the app's Settings → Integrations):**
- Payment processing (marking "Paid" doesn't move real money — needs your own Stripe/JazzCash account)
- SMS/email reminders (needs your own Twilio/SendGrid account)
- Real file storage for scanned documents or X-rays

---

## Project structure

```
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            # Entry point
    ├── storagePolyfill.js  # localStorage fallback (see above)
    └── App.jsx             # The entire application
```
