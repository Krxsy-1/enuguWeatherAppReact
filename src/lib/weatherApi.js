// Open-Meteo is free for non-commercial use and needs no API key,
// so there is no secret to leak in the browser bundle.
const API_URL = 'https://api.open-meteo.com/v1/forecast'
const PAST_DAYS = 7

const params = new URLSearchParams({
  latitude: '6.4527',
  longitude: '7.5103',
  timezone: 'Africa/Lagos',
  past_days: String(PAST_DAYS),
  forecast_days: '10',
  current: [
    'temperature_2m',
    'apparent_temperature',
    'relative_humidity_2m',
    'dew_point_2m',
    'is_day',
    'weather_code',
    'wind_speed_10m',
    'wind_direction_10m',
    'wind_gusts_10m',
  ].join(','),
  hourly: [
    'temperature_2m',
    'precipitation_probability',
    'weather_code',
    'is_day',
    'wind_gusts_10m',
  ].join(','),
  daily: [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'precipitation_probability_max',
    'sunrise',
    'sunset',
  ].join(','),
})

export async function fetchWeather(signal) {
  const response = await fetch(`${API_URL}?${params}`, { signal })
  if (!response.ok) {
    throw new Error(`Forecast request failed with status ${response.status}`)
  }
  return shapeWeather(await response.json())
}

export function shapeWeather({ current, hourly, daily }) {
  const days = daily.time.map((date, i) => ({
    date,
    code: daily.weather_code[i],
    high: daily.temperature_2m_max[i],
    low: daily.temperature_2m_min[i],
    rainChance: daily.precipitation_probability_max[i] ?? 0,
    sunrise: daily.sunrise[i],
    sunset: daily.sunset[i],
  }))

  // Times come back as Enugu local strings ("2026-12-26T14:00"), which sort
  // correctly as text. Parsing them with Date would use the visitor's timezone.
  const thisHour = `${current.time.slice(0, 13)}:00`
  const start = Math.max(hourly.time.indexOf(thisHour), 0)
  const hours = hourly.time.slice(start, start + 24).map((time, i) => ({
    time,
    temp: hourly.temperature_2m[start + i],
    rainChance: hourly.precipitation_probability[start + i] ?? 0,
    code: hourly.weather_code[start + i],
    isDay: hourly.is_day[start + i] === 1,
    gust: hourly.wind_gusts_10m[start + i],
  }))

  // Keep the "Now" column in step with the live reading in the header.
  if (hours.length) {
    hours[0].temp = current.temperature_2m
    hours[0].code = current.weather_code
    hours[0].isDay = current.is_day === 1
  }

  const pastHighs = days
    .slice(0, PAST_DAYS)
    .map((day) => day.high)
    .filter((high) => high !== null)

  return {
    now: {
      time: current.time,
      temp: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      dewPoint: current.dew_point_2m,
      isDay: current.is_day === 1,
      code: current.weather_code,
      windSpeed: current.wind_speed_10m,
      windDirection: current.wind_direction_10m,
      windGust: current.wind_gusts_10m,
    },
    hours,
    days: days.slice(PAST_DAYS),
    pastWeekHigh: pastHighs.length
      ? pastHighs.reduce((sum, high) => sum + high, 0) / pastHighs.length
      : null,
  }
}
