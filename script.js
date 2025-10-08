// Weather App using OpenWeatherMap API
const API_KEY = 'YOUR_API_KEY'; // <- Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const form = document.getElementById('searchForm');
const cityInput = document.getElementById('city');
const unitToggle = document.getElementById('unitToggle');
const locBtn = document.getElementById('locBtn');

const result = document.getElementById('result');
const errorBox = document.getElementById('error');
const place = document.getElementById('place');
const updated = document.getElementById('updated');
const icon = document.getElementById('icon');
const temp = document.getElementById('temp');
const condition = document.getElementById('condition');
const feels = document.getElementById('feels');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const pressure = document.getElementById('pressure');
const minmax = document.getElementById('minmax');

function units(){
  return unitToggle.checked ? 'imperial' : 'metric';
}
function unitSymbol(){
  return unitToggle.checked ? '°F' : '°C';
}
function windUnit(){
  return unitToggle.checked ? 'mph' : 'm/s';
}

async function fetchWeather(params){
  const url = new URL(BASE_URL);
  url.search = new URLSearchParams({ ...params, appid: API_KEY, units: units() });
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API Error: ${res.status} ${text}`);
  }
  return res.json();
}

function renderWeather(d){
  // City / Country
  place.textContent = `${d.name}, ${d.sys.country}`;
  updated.textContent = new Date(d.dt * 1000).toLocaleString();
  // Icon & main temp
  const code = d.weather?.[0]?.icon ?? '01d';
  icon.src = `https://openweathermap.org/img/wn/${code}@2x.png`;
  icon.alt = d.weather?.[0]?.description ?? 'weather icon';
  temp.textContent = `${Math.round(d.main.temp)}${unitSymbol()}`;
  condition.textContent = d.weather?.[0]?.main ?? '—';
  feels.textContent = `Feels like ${Math.round(d.main.feels_like)}${unitSymbol()}`;
  humidity.textContent = `${d.main.humidity}%`;
  wind.textContent = `${Math.round(d.wind.speed)} ${windUnit()}`;
  pressure.textContent = `${d.main.pressure} hPa`;
  minmax.textContent = `${Math.round(d.main.temp_min)}${unitSymbol()} / ${Math.round(d.main.temp_max)}${unitSymbol()}`;

  errorBox.hidden = true;
  result.hidden = false;
}

function showError(msg){
  errorBox.textContent = msg;
  errorBox.hidden = false;
  result.hidden = true;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const q = cityInput.value.trim();
  if (!q) return;
  try{
    const data = await fetchWeather({ q });
    renderWeather(data);
  } catch(err){
    showError('City not found or API error. Please check the name or your API key.');
    console.error(err);
  }
});

locBtn.addEventListener('click', () => {
  if (!navigator.geolocation) {
    showError('Geolocation is not supported by your browser.');
    return;
  }
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude: lat, longitude: lon } = pos.coords;
    try{
      const data = await fetchWeather({ lat, lon });
      renderWeather(data);
    } catch(err){
      showError('Failed to fetch weather for your location. Check API key/permissions.');
      console.error(err);
    }
  }, (err) => {
    showError('Location permission denied. You can still search by city name.');
  });
});

unitToggle.addEventListener('change', async () => {
  // Re-fetch last searched location if available for consistent units.
  if (!result.hidden){
    const lastCity = place.textContent.split(',')[0];
    if (lastCity && lastCity !== '—'){
      try{
        const data = await fetchWeather({ q: lastCity });
        renderWeather(data);
      }catch{ /* ignore */ }
    }
  }
});
