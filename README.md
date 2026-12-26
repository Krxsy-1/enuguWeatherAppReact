# Enugu Weather

Live weather for Enugu, Nigeria: current conditions, the next 24 hours and the next 5 days.

Live site: https://enugu-weather-app-react.vercel.app

## Built with

- React and Vite
- Tailwind CSS
- [OpenWeather](https://openweathermap.org/api) for weather data (current weather and the 5 day / 3 hour forecast)
- A Vercel Function that keeps the API key off the page

## Run it locally

```bash
npm install
cp .env.example .env   # then add your OpenWeather key
npm run dev
```

## Structure

- `api/weather.js` calls OpenWeather on the server
- `src/lib/weatherApi.js` fetches the forecast and shapes it for the page
- `src/lib/conditions.js` turns weather codes into labels and icons
- `src/lib/format.js` formats times and writes the summary sentences
- `src/components` holds the page sections
