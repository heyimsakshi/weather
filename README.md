# Weather-Based Outfit Recommender (Parcel)

A responsive weather dashboard where users enter a city to see **current weather** (temperature, condition, wind, humidity) and get an **outfit recommendation**. Includes **last 5 searches**, graceful error handling, and **light/dark theme**. Optional **auto-suggest** and **retry** included.

## Tech Stack
- React 18 + Parcel 2
- Context + Reducer for state (weather, history, theme)
- Modular components and services

## 1) Installation

### Prerequisites
- Node.js >= 18
- npm (or pnpm/yarn)

### Steps
```bash
git clone <your-public-repo-url>
cd weather-outfit-recommender-parcel
npm install
# Optional: enable live data + autosuggest
cp .env.example .env
# Set your key in .env:
# VITE_OWM_API_KEY=YOUR_OPENWEATHERMAP_KEY_HERE
```

## 2) Run locally
```bash
npm run dev
```
- Open the printed URL (e.g., http://localhost:5173).

## 3) Build
```bash
npm run build
```
- Output is in `dist/`.

## 4) How it works
- **Search:** Type a city; with an API key, a debounced suggestion list appears (OpenWeather Geo API).
- **Weather:** Shows °C, condition, wind, humidity.
- **Outfit:** Simple rules based on temp + condition.
- **History:** Last 5 unique searches (in-memory). Click to re-run.
- **Errors:** Clear UI messages for invalid city/API/network and light retry logic.
- **Theme:** Light/Dark via CSS variables + localStorage.
- **Offline/Mock:** Without a key (or offline), the app uses a mocked response so it still demos.

## 5) Environment variables (Parcel)
- Parcel reads `process.env.*` at build time.
- We use `process.env.VITE_OWM_API_KEY` for the OpenWeather key.

## 6) Assumptions & Decisions
- No key → mock data for core UX demonstration.
- Keep state simple (Context/Reducer).
- History is volatile (in-memory) per the brief.
- Temp in °C; Kelvin→C conversion helper.
- Minimal styling for clarity; responsive layout.

## 7) Scripts
```bash
npm run dev     # start dev server (Parcel)
npm run build   # production build
```

## 8) Structure
```
weather-outfit-recommender-parcel/
  src/
    components/
      HistoryList.jsx
      SearchBar.jsx
      ThemeToggle.jsx
      WeatherCard.jsx
    context/
      WeatherContext.jsx
    services/
      weatherApi.js
    utils/
      outfit.js
    App.jsx
    main.jsx
    styles.css
  .env.example
  index.html
  package.json
  .gitignore
```

## 9) Notes for Reviewers
- Small, meaningful modules; clear separation of concerns.
- Error states and retry implemented.
- Mock fallback ensures the app always runs for review.
