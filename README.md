# PRODIGY_WD_05 — Weather App

## 🎯 Task Objective
Build a weather web app that fetches live data from a weather API based on the **user's current location** or a **searched city**, and displays temperature, conditions, humidity, wind, etc.

## 🧱 Tech Stack
- HTML
- CSS
- JavaScript (Fetch API, Geolocation)

## 🔑 API Setup (OpenWeatherMap)
1. Create a free account at https://openweathermap.org/api
2. Create an **API key**.
3. In `script.js`, replace:
```js
const API_KEY = 'YOUR_API_KEY';
```
with your key string.
4. (Optional) To avoid exposing the key in public repos, use a simple proxy or host on a backend. For this task, an inline key is acceptable.

## 🚀 How to Run
1. Replace the API key as above.
2. Open `index.html` in your browser.
3. Search by **city name** or click **Use Current Location** (allow permission).

```bash
# Optional: run a local server
python -m http.server 8000
# open http://localhost:8000
```

## ✨ Features
- Search by city or use device geolocation
- Metric (°C) and Imperial (°F) toggle
- Shows: temp, feels-like, condition, humidity, wind, pressure, min/max
- Error handling for invalid city, denied location, or API errors
- Responsive design

## 📚 Learnings
- Using `fetch` with query params
- Handling geolocation & permissions
- Updating the DOM based on API responses

---
Internship: **Prodigy InfoTech — Web Development**  
Task: **PRODIGY_WD_05** (Weather App)
