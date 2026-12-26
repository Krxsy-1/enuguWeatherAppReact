import { WiDirectionUp } from 'react-icons/wi'
import { clock, compass, daylight, degrees, feelsLikeNote, pastWeekNote } from '../lib/format'
import Panel from './Panel'

function Detail({ title, value, children }) {
  return (
    <Panel title={title}>
      <p className="text-4xl font-semibold leading-none">{value}</p>
      <p className="mt-3 text-base leading-snug text-muted">{children}</p>
    </Panel>
  )
}

function Details({ now, today, pastWeekHigh }) {
  return (
    <div className="grid gap-4 min-[360px]:grid-cols-2">
      <Detail title="Feels like" value={degrees(now.feelsLike)}>
        {feelsLikeNote(now.feelsLike, now.temp)}
      </Detail>

      <Detail title="Humidity" value={`${now.humidity}%`}>
        The dew point is {degrees(now.dewPoint)} right now.
      </Detail>

      <Panel title="Wind" className="min-[360px]:col-span-2">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-4xl font-semibold leading-none">
              {Math.round(now.windSpeed)} <span className="text-lg">km/h</span>
            </p>
            <p className="mt-3 text-base leading-snug text-muted">
              From the {compass(now.windDirection)}, with gusts of {Math.round(now.windGust)} km/h.
            </p>
          </div>
          <span className="grid size-18 shrink-0 place-items-center rounded-full bg-bg">
            {/* Wind direction is where it comes from, so the arrow points the other way. */}
            <WiDirectionUp
              className="text-6xl"
              style={{ transform: `rotate(${now.windDirection + 180}deg)` }}
              aria-hidden="true"
            />
          </span>
        </div>
      </Panel>

      <Detail title="Sunset" value={clock(today.sunset)}>
        Sunrise is at {clock(today.sunrise)}, giving {daylight(today.sunrise, today.sunset)} of daylight.
      </Detail>

      {pastWeekHigh !== null && (
        <Detail title="Today’s high" value={degrees(today.high)}>
          {pastWeekNote(today.high, pastWeekHigh)}
        </Detail>
      )}
    </div>
  )
}

export default Details
