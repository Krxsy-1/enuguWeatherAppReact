import { describe } from '../lib/conditions'
import { degrees, hourLabel } from '../lib/format'
import Panel from './Panel'

function Hourly({ now, steps }) {
  return (
    <Panel title="Next 24 hours">
      <div
        className="thin-scrollbar relative overflow-x-auto rounded-lg pb-3"
        tabIndex={0}
        role="region"
        aria-label="Forecast every 3 hours, scrolls sideways"
      >
        <ol className="flex min-w-max justify-between gap-1">
          {[now, ...steps].map((step) => {
            const { label, Icon } = describe(step.condition)
            const isNow = step === now
            return (
              <li key={step.time} className="flex w-14 flex-col items-center gap-1">
                <span className="text-sm text-muted">{isNow ? 'Now' : hourLabel(step.time)}</span>
                <Icon className="text-4xl" role="img" aria-label={label} />
                <span className="text-lg font-semibold">{degrees(step.temp)}</span>
                {!isNow && (
                  <span className={`text-sm ${step.rainChance >= 20 ? 'text-rain' : 'text-muted'}`}>
                    {step.rainChance}%<span className="sr-only"> chance of rain</span>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </Panel>
  )
}

export default Hourly
