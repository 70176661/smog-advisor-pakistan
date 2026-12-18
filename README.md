# Smog Advisor Pakistan

A fast, zero-dependency static web app providing live US EPA Air Quality Index (AQI) readings, plain-language health guidance, best/worst outdoor hours, and a 3-day smog outlook for major cities in Pakistan.

**Live Site:** https://smog-advisor-pakistan.vercel.app

## Features

- **12 Pakistani Cities + Custom Search:** Quick-switch chips and dropdown for Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Gujranwala, Sialkot, Hyderabad, and Bahawalpur, plus an optional worldwide city search via Open-Meteo Geocoding.
- **Use My Location:** Browser Geolocation mapped to the nearest listed Pakistani city.
- **Atmospheric AQI Hero:** Full-width dynamic gradient and hazy-edge theme driven by exact US EPA AQI categories (`0–50`, `51–100`, `101–150`, `151–200`, `201–300`, `301+`) with PM2.5 and PM10 readings.
- **Tailored Daily Advice:** Actionable guidance across 6 groups (*Everyone, Children, Elderly, Asthma/Heart, Outdoor Workers, Athletes*) covering outdoor activity, school/play, N95/KN95 vs. cloth/surgical masks, indoor air, and urgent medical symptoms.
- **Best & Worst Hours Today:** Finds the cleanest and worst 2-hour windows between 6:00 AM and 9:00 PM from today's hourly forecast.
- **24-Hour Interactive SVG Chart:** Hand-crafted inline SVG chart with AQI category bands, a "Now" marker, and hover/tap tooltips.
- **3-Day Outlook & City Ranking:** Min/avg/max daily cards and a live ranked comparison across all 12 cities fetched in parallel (`Promise.allSettled`).
- **Bilingual & Accessible:** Instant **English / Roman Urdu** toggle, system-default **Dark Mode** toggle, URL hash sharing (`#city=...&group=...`), Web Share API with clipboard fallback, and `localStorage` offline caching.

## Tech Stack

- Plain HTML5, CSS3, and Vanilla JavaScript (no frameworks, no build step, no API keys)
- Hand-written inline SVG charts and mask illustrations
- Data: [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) & Geocoding API
- Deployable directly on Vercel or any static host

## Local Preview

Serve the folder with any static HTTP server, for example:

```bash
npx serve .
```
