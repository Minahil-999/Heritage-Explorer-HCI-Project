# Heritage Explorer — Interactive Museum & Heritage Site Guide

A minimalist, editorial **React + Vite** web application built for a university **Human-Computer Interaction (HCI)** project celebrating Pakistan’s museums, monuments, archaeological sites, and living cultural heritage.

---

## Visual Design System

| Role | Color | Hex |
|------|-------|-----|
| Main Background | Soft Cream | `#F5F1EA` |
| Navigation, Accents & Footer | Midnight Navy | `#24364B` |
| Buttons & Highlights | Terracotta | `#C4775A` |
| Cards & Content Sections | Pure White | `#FFFFFF` |
| Main Body Text | Charcoal | `#242A30` |
| Secondary / Subtle Text | Muted Blue Grey | `#A7B4B8` |

- **Headings:** `Playfair Display`
- **Body & UI:** `DM Sans`

---

## How to Run Locally

### Option 1: One-Click Launcher (Windows)
Double-click **`OPEN-WEBSITE.bat`** inside this folder. It starts the built production site locally and opens `http://127.0.0.1:4173` automatically.

### Option 2: Visual Studio Code Terminal
```bash
npm install   # already installed in this folder
npm run dev   # starts development server
npm run build # creates production build in dist/
```

---

## Demo Login Credentials (Demonstration Only)

- **Email:** `demo@heritageexplorer.pk`
- **Password:** `Heritage@2026`
- A **Fill Demo Credentials** button is built into the `/login` page.
- Authentication uses browser `localStorage` purely for this university HCI demonstration—**not production-grade security**.
- Protected pages (`/planner`, `/favorites`, `/profile`) redirect unauthenticated visitors to `/login` with a helpful message and redirect back after login.

---

## All 12 Complete Pages

| # | Page | Route | Key Features |
|---|------|-------|--------------|
| 1 | **Home** | `/` | Hero (*“Explore the Past. Discover Our Heritage.”*), feature strip, featured destinations, categories, short About section |
| 2 | **Sign Up** | `/signup` | Name, email, password strength meter, confirm password validation, show/hide toggles, demo notice |
| 3 | **Login** | `/login` | Demo credentials autofill, Remember Me, show/hide password, redirect handling, demo notice |
| 4 | **Explore Heritage Sites** | `/explore` | All 10 destinations, search by name, category filter, location (province) filter, sort options, favorites |
| 5 | **Place Details** | `/place/:id` | Large authentic photo, gallery + lightbox, history, cultural importance, architecture, facts, embedded Leaflet map preview, Favorites & Visit Planner actions |
| 6 | **Interactive Map** | `/map` | Real Leaflet.js + OpenStreetMap map with 10 accurate pins, popups, search, category filter, synced directory list |
| 7 | **Virtual Museum Tour** | `/virtual-tour` | Real museum & artifact photography, gallery category filters, Prev/Next nav, full-size lightbox, captions (honestly image-based, not fake 360°) |
| 8 | **Historical Stories** | `/stories` | Featured story, essays across 5 themes, search & category filters, Read More reader modal, chronological Historical Timeline |
| 9 | **Visit Planner** *(Protected)* | `/planner` | Destination selector, planned date, notes, save/edit/delete with confirm dialog, `localStorage` persistence |
| 10 | **Favorites** *(Protected)* | `/favorites` | Saved destinations grid, View Details, Remove confirmation, empty state |
| 11 | **Reviews & Feedback** | `/reviews` | Destination selector, 1–5 star rating, review textarea, validation, average rating, transparent **Demo Review** labels |
| 12 | **Profile & Settings** *(Protected)* | `/profile` | Edit name/email, saved/plan counts, larger-text accessibility toggle, Logout, reset demo data |
