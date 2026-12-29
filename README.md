# Heritage Explorer — Interactive Museum & Heritage Site Guide

**Student:** Minahil Khan  
**Roll Number:** 067  
**Course:** Human-Computer Interaction (HCI)  
**Topic:** Interactive Museum and Heritage Site Guide

A university HCI project celebrating ten significant Pakistani museums, forts, mosques, archaeological sites, monuments, and living cultural traditions through two connected React + Vite applications sharing the same authentic visual design system, dataset, and 29 locally stored real photographs.

## Live Links (GitHub Pages)

- **Portal:** https://minahil-999.github.io/Heritage-Explorer-HCI-Project/
- **Website (`Website/`):** https://minahil-999.github.io/Heritage-Explorer-HCI-Project/website/
- **Mobile App Prototype (`Mobile-App/`):** https://minahil-999.github.io/Heritage-Explorer-HCI-Project/mobile-app/

## Repository Structure

```text
Heritage-Explorer-HCI-Project/
├── Website/       # Heritage Explorer responsive website (React 18 + Vite 6 + React Router + Leaflet)
├── Mobile-App/    # Heritage Explorer mobile web app prototype inside smartphone frame (React 18 + Vite 6 + Leaflet)
├── .github/       # Automated GitHub Pages build & deployment workflow
└── README.md
```

## Included Pakistani Heritage Destinations (10 Sites)

1. Lahore Fort (*Shahi Qila*) — Lahore, Punjab *(UNESCO)*
2. Badshahi Mosque — Lahore, Punjab
3. Mohenjo-Daro — Larkana, Sindh *(UNESCO)*
4. Taxila Museum — Taxila, Punjab *(UNESCO)*
5. Pakistan Monument — Islamabad, ICT
6. Rohtas Fort — Jhelum, Punjab *(UNESCO)*
7. Faisal Mosque — Islamabad, ICT
8. Lok Virsa Museum — Islamabad, ICT
9. Shalimar Gardens — Lahore, Punjab *(UNESCO)*
10. Makli Necropolis — Thatta, Sindh *(UNESCO)*

## How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (tested with Node.js v26.15.1) and `npm`

### 1. Run the Website (`Website/`)
```bash
cd Website
npm install
npm run dev      # Development server: http://localhost:5173
npm run build    # Production build into Website/dist/
npm run preview  # Preview production build
```

### 2. Run the Mobile App Prototype (`Mobile-App/`)
```bash
cd Mobile-App
npm install
npm run dev      # Development server: http://127.0.0.1:5174
npm run build    # Production build into Mobile-App/dist/
npm run preview  # Preview production build: http://127.0.0.1:4174
```

*Note: On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`. Both folders also include one-click Windows launchers (`OPEN-WEBSITE.bat` and `OPEN-APP.bat`).*

## Notes on Technology & Storage
- Both projects are **client-side React 18 + Vite 6** apps using browser `localStorage` / `sessionStorage` for accounts, favorites, saved stories, visit plans, and accessibility settings (demonstration only — no backend server or paid API keys required).
- The Mobile App is an **interactive mobile web application prototype** rendered inside a realistic smartphone frame (not React Native/Expo/Flutter).
- Maps use **Leaflet 1.9.4** with English-labelled **Esri World Street Map** and **World Topo Map** tiles.
- All 29 heritage photographs are authentic local assets bundled inside each project's `public/images/` folder.
