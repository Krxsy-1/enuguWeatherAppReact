// Runs on the server (a Vercel Function), so the OpenWeather key never
// reaches the browser. The page calls /api/weather instead.
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

async function callOpenWeather(path, key) {
  const query = new URLSearchParams({ q: 'Enugu,NG', units: 'metric', appid: key })
  const response = await fetch(`${BASE_URL}/${path}?${query}`)
  const body = await response.json()
  if (!response.ok) {
    throw new Error(`OpenWeather ${path} returned ${response.status}: ${body.message}`)
  }
  return body
}

export async function GET() {
  const key = process.env.OPENWEATHER_API_KEY || process.env.VITE_API_KEY
  if (!key) {
    console.error('OPENWEATHER_API_KEY is not set')
    return Response.json({ error: 'Weather is not configured' }, { status: 500 })
  }

  try {
    const [current, forecast] = await Promise.all([
      callOpenWeather('weather', key),
      callOpenWeather('forecast', key),
    ])
    return Response.json(
      { current, forecast },
      // Share one response between visitors for 10 minutes to save API calls.
      { headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=300' } },
    )
  } catch (error) {
    console.error(error.message)
    return Response.json({ error: 'Weather is unavailable' }, { status: 502 })
  }
}
