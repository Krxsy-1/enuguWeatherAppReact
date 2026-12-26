import { useEffect, useState } from 'react'
import { describe, isDaytime, isWet } from '../lib/conditions'
import { clock, degrees, gustSummary, rainSummary } from '../lib/format'
import { fetchWeather } from '../lib/weatherApi'
import Daily from './Daily'
import { Comfort, SunAndVisibility } from './Details'
import Hourly from './Hourly'
import Sky from './Sky'

const REFRESH_MS = 15 * 60 * 1000

function WeatherApp() {
  const [weather, setWeather] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        const result = await fetchWeather(controller.signal)
        setWeather(result)
        setFailed(false)
      } catch (error) {
        if (controller.signal.aborted) return
        console.error(error)
        setFailed(true)
      }
    }

    load()
    const timer = setInterval(load, REFRESH_MS)
    return () => {
      controller.abort()
      clearInterval(timer)
    }
  }, [attempt])

  const retry = () => {
    setFailed(false)
    setAttempt((count) => count + 1)
  }

  if (!weather) {
    return (
      <Sky full>
        <h1 className="text-3xl font-semibold leading-tight">Enugu</h1>
        {failed ? (
          <div role="alert">
            <p className="mt-2 max-w-md text-lg">
              The forecast didn’t load. Check your connection, then try again.
            </p>
            <button
              type="button"
              onClick={retry}
              className="mt-6 min-h-11 rounded-lg bg-text px-5 font-semibold text-bg transition-colors duration-200 hover:bg-muted active:bg-rain"
            >
              Reload forecast
            </button>
          </div>
        ) : (
          <p role="status" className="mt-2 text-lg">
            Loading the forecast…
          </p>
        )}
      </Sky>
    )
  }

  const { now, steps, days, high, low } = weather
  const { label } = describe(now.condition)

  return (
    <div className="appear">
      <Sky rainy={isWet(now.condition)} night={!isDaytime(now.condition)}>
        <h1 className="text-3xl font-semibold leading-tight">Enugu</h1>
        <div className="mt-4 flex flex-col gap-x-12 gap-y-4 md:flex-row md:items-end md:justify-between">
          <p className="text-[7rem] font-light leading-[0.85] tracking-tight sm:text-[10rem]">
            {degrees(now.temp)}
          </p>
          <div className="max-w-md md:pb-2">
            <p className="text-2xl font-semibold leading-tight">{label}</p>
            <p className="mt-1 text-lg">
              High {degrees(high)}, low {degrees(low)} over 24 hours
            </p>
            <p className="mt-3 text-lg leading-snug">
              {rainSummary(steps)} {gustSummary(now, steps)}
            </p>
          </div>
        </div>
      </Sky>

      <main className="mx-auto grid max-w-6xl gap-4 px-4 py-4 sm:px-8 sm:py-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="grid min-w-0 content-start gap-4">
          <Hourly now={now} steps={steps} />
          <Comfort now={now} />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <Daily days={days} className="flex flex-1 flex-col" />
          <SunAndVisibility now={now} />
        </div>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-2 text-base text-muted sm:px-8">
        <p>
          {failed
            ? `Couldn’t refresh. Showing the forecast from ${clock(now.time)}.`
            : `Updated ${clock(now.time)}, Enugu time.`}{' '}
          Weather data by{' '}
          <a
            href="https://openweathermap.org/"
            className="inline-block py-2.5 text-text underline underline-offset-4 transition-colors duration-200 hover:text-rain active:text-muted"
          >
            OpenWeather
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

export default WeatherApp
