# Enugu Weather

Live weather for Enugu, Nigeria: current conditions, the next 24 hours and the next 10 days.

Live site: https://enugu-weather-app-react.vercel.app

## Built with

- React and Vite
- Tailwind CSS
- [Open-Meteo](https://open-meteo.com/) for weather data (no API key needed)

## Run it locally

```bash
npm install
npm run dev
```

## Structure

- `src/lib/weatherApi.js` fetches the forecast and shapes it for the page
- `src/lib/conditions.js` turns weather codes into labels and icons
- `src/lib/format.js` formats times and writes the summary sentences
- `src/components` holds the page sections
