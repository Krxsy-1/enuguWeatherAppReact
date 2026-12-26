export async function fetchWeather(signal) {
  const response = await fetch('/api/weather', { signal })
  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}`)
  }
  return shapeWeather(await response.json())
}

const KMH = 3.6 // OpenWeather sends metres per second

// Magnus formula: OpenWeather's free plan gives humidity but not dew point.
function dewPoint(temp, humidity) {
  const gamma = Math.log(humidity / 100) + (17.62 * temp) / (243.12 + temp)
  return (243.12 * gamma) / (17.62 - gamma)
}

export function shapeWeather({ current, forecast }) {
  // Turn unix seconds into Enugu local time ("2026-12-26T14:00"),
  // so visitors in other timezones still see Enugu's clock.
  const local = (seconds) =>
    new Date((seconds + current.timezone) * 1000).toISOString().slice(0, 16)

  const reading = (item) => ({
    time: local(item.dt),
    temp: item.main.temp,
    condition: item.weather[0],
  })

  const now = {
    ...reading(current),
    feelsLike: current.main.feels_like,
    humidity: current.main.humidity,
    dewPoint: dewPoint(current.main.temp, current.main.humidity),
    visibility: current.visibility ?? null,
    windSpeed: current.wind.speed * KMH,
    windDirection: current.wind.deg,
    windGust: current.wind.gust === undefined ? null : current.wind.gust * KMH,
    sunrise: local(current.sys.sunrise),
    sunset: local(current.sys.sunset),
  }

  const steps = forecast.list
    .filter((item) => item.dt > current.dt)
    .map((item) => ({
      ...reading(item),
      rainChance: Math.round((item.pop ?? 0) * 100),
      gust: (item.wind.gust ?? item.wind.speed) * KMH,
    }))

  const nextDay = steps.slice(0, 8)
  const nextTemps = [now, ...nextDay].map((step) => step.temp)

  return {
    now,
    steps: nextDay,
    high: Math.max(...nextTemps),
    low: Math.min(...nextTemps),
    days: groupByDay(now, steps),
  }
}

function groupByDay(now, steps) {
  const today = now.time.slice(0, 10)
  const groups = new Map([[today, []]])
  for (const step of steps) {
    const date = step.time.slice(0, 10)
    groups.set(date, [...(groups.get(date) ?? []), step])
  }

  return [...groups]
    // The last day is often cut short, which would give it a false high and low.
    .filter(([date, day]) => date === today || day.length === 8)
    .slice(0, 5)
    .map(([date, day]) => {
      const readings = date === today ? [now, ...day] : day
      const temps = readings.map((item) => item.temp)
      const wettest = day.reduce(
        (a, b) => (b.rainChance > a.rainChance ? b : a),
        { rainChance: 0 },
      )
      const midday = readings.reduce((a, b) => (fromMidday(b) < fromMidday(a) ? b : a))
      return {
        date,
        name: date === today ? (Number(now.time.slice(11, 13)) >= 18 ? 'Tonight' : 'Today') : null,
        high: Math.max(...temps),
        low: Math.min(...temps),
        rainChance: wettest.rainChance,
        condition: (wettest.rainChance >= 50 ? wettest : midday).condition,
      }
    })
}

const fromMidday = (item) => Math.abs(Number(item.time.slice(11, 13)) - 13)
