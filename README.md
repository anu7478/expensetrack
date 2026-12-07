<p align="center"><img src="assets/cover.svg" alt="ExpenseTrack" width="100%"></p>

<p align="center">
  <a href="https://anu7478.github.io/expensetrack/"><b>🔴 Live demo</b></a> ·
  <a href="#features">Features</a> ·
  <a href="#how-offline-works">Offline</a>
</p>

# ExpenseTrack: Offline Expense Tracker & Budget App

A simple personal finance app that **works without internet** and can be installed on a phone like a native app (Progressive Web App). Add expenses in two taps, set a budget per category, and see where your money goes each month.

## Features

- ➕ **Quick add**: title, amount, category, date
- 🎯 **Category budgets** with progress bars that turn red when you overspend
- 📅 **Monthly view** with spent, budget and money left
- 🗑️ Delete entries, edit budgets inline
- 📤 **CSV export** for Excel or Google Sheets
- 📶 **Offline-first** with a Service Worker cache
- 📲 **Installable PWA** (manifest + icon), runs full-screen on Android and iOS
- 🔒 Data stays on the device in `localStorage`, nothing is uploaded

## How offline works

`sw.js` caches the app shell (`index.html`, `app.js`, `manifest.json`) on first visit and serves it from the cache afterwards, so the app opens even in airplane mode. All reads and writes go to `localStorage` through a small `store` helper that also handles private-browsing errors.

## Project structure

```
index.html      UI and styles
app.js          state, budgets, rendering, CSV export
sw.js           offline cache (Service Worker)
manifest.json   PWA install settings
icon.svg        app icon
```

## Tech stack

Vanilla JavaScript · Service Worker API · Web App Manifest · localStorage · CSS Grid · GitHub Pages

## Run locally

```bash
git clone https://github.com/anu7478/expensetrack.git
cd expensetrack
python3 -m http.server 8000
```

(Service Workers need `http://localhost` or HTTPS, not `file://`.)

## Roadmap

- [ ] Recurring expenses (rent, subscriptions)
- [ ] Charts by month
- [ ] Optional cloud sync with Firebase

---

Built by **Annapurna Kumari**, freelance full-stack & Flutter developer. Need a mobile-friendly app for your idea? [Let's talk on LinkedIn](https://www.linkedin.com/in/annapurna-kumari-ba36a8297/).
