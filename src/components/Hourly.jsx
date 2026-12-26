import { describe } from '../lib/conditions'
import { degrees, hourLabel } from '../lib/format'
import Panel from './Panel'

function Hourly({ hours }) {
  return (
    <Panel title="Next 24 hours">
      <div
        className="thin-scrollbar relative overflow-x-auto rounded-lg pb-3"
        tabIndex={0}
        role="region"
        aria-label="Hourly forecast, scrolls sideways"
      >
        <ol className="flex w-max gap-1">
          {hours.map((hour, i) => {
            const { label, Icon } = describe(hour.code, hour.isDay)
            return (
              <li key={hour.time} className="flex w-16 flex-col items-center gap-1">
                <span className="text-sm text-muted">{i === 0 ? 'Now' : hourLabel(hour.time)}</span>
                <Icon className="text-4xl" role="img" aria-label={label} />
                <span className="text-lg font-semibold">{degrees(hour.temp)}</span>
                <span className={`text-sm ${hour.rainChance >= 20 ? 'text-rain' : 'text-muted'}`}>
                  {hour.rainChance}%<span className="sr-only"> chance of rain</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </Panel>
  )
}

export default Hourly
