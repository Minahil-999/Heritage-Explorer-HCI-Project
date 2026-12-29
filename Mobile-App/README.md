# Heritage Explorer — Mobile App

An interactive mobile application preview of **Heritage Explorer**, presented inside a realistic centered smartphone frame matching the original website's visual identity, branding, datasets, and verified photography.

## How to Open the App

1. Double-click **`OPEN-APP.bat`** inside this folder (`heritage-explorer-mobile`).
2. The launcher automatically starts the local preview server on `http://127.0.0.1:4174` and opens your default browser.
3. Keep the command window open while exploring the app; close it or press `Ctrl+C` when finished.

## Key Files

- **`OPEN-APP.bat`** — One-click Windows launcher.
- **`index.html`** — Browser entry point loading the React mobile app and fonts.
- **`dist/index.html`** — Built production bundle served by `OPEN-APP.bat`.
- **`src/`** — Complete mobile app source code (screens, contexts, components, data, styles).
- **`public/images/`** — 29 verified high-resolution photographs matching all 10 heritage sites.

## Features Included

- Welcome screen with **Log In**, **Sign Up**, and **Continue as Guest**
- Guest session showing **Guest User** and **Guest Account** label (with Exit Guest Mode)
- Home discovery feed & quick navigation
- Explore Heritage Sites with live search, category chips, province filter, and sort options
- Destination Details with photo gallery carousel, full-screen zoom, overview, history, architecture & visit guide
- Interactive Leaflet Map (English Esri basemap, street/terrain switch, numbered pins, preview cards)
- Virtual Museum Tour (Taxila Museum, Gandhara Gallery & Indus Valley, Lok Virsa & Monumental Heritage)
- Historical Stories & Chronological Timeline with bookmarking and full story reader
- Visit Planner with full Create, Edit, and Delete support plus confirmation dialogs
- Favorites & Saved items (sites, stories, plans)
- Profile & Settings (larger reading text, enhanced contrast, local data reset)
- Back buttons on secondary screens + full browser/Android Back button support

*(Reviews & Ratings and Quizzes are excluded from the mobile app as requested.)*

## Design System

- Soft Cream: `#F5F1EA`
- Midnight Navy: `#24364B`
- Terracotta: `#C4775A`
- White: `#FFFFFF`
- Charcoal: `#242A30`
- Muted Blue Grey: `#A7B4B8`
- Typography: **Playfair Display** (headings) & **DM Sans** (body)
