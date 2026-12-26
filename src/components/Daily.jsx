import { describe } from '../lib/conditions'
import { degrees, weekday } from '../lib/format'
import Panel from './Panel'

function Daily({ days, className }) {
  const coldest = Math.min(...days.map((day) => day.low))
  const hottest = Math.max(...days.map((day) => day.high))
  const spread = hottest - coldest || 1

  return (
    <Panel title="Next 10 days" className={className}>
      <ol className="flex flex-1 flex-col justify-between gap-1">
        {days.map((day, i) => {
          const { label, Icon } = describe(day.code)
          return (
            <li
              key={day.date}
              className="grid min-h-11 grid-cols-[3rem_2rem_2.5rem_1fr] items-center gap-2 sm:grid-cols-[6.5rem_2.25rem_3rem_1fr]"
            >
              <span className="font-semibold">
                {i === 0 ? (
                  'Today'
                ) : (
                  <>
                    <span className="sm:hidden">{weekday(day.date, 'short')}</span>
                    <span className="hidden sm:inline">{weekday(day.date)}</span>
                  </>
                )}
              </span>
              <Icon className="text-3xl" role="img" aria-label={label} />
              <span className={`text-sm ${day.rainChance >= 20 ? 'text-rain' : 'text-muted'}`}>
                {day.rainChance}%<span className="sr-only"> chance of rain</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-8 text-right text-muted">
                  <span className="sr-only">Low </span>
                  {degrees(day.low)}
                </span>
                <span className="relative h-1.5 flex-1 rounded-full bg-track" aria-hidden="true">
                  <span
                    className="absolute inset-y-0 rounded-full bg-text"
                    style={{
                      left: `${((day.low - coldest) / spread) * 100}%`,
                      right: `${((hottest - day.high) / spread) * 100}%`,
                    }}
                  />
                </span>
                <span className="w-8 text-right font-semibold">
                  <span className="sr-only">High </span>
                  {degrees(day.high)}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    </Panel>
  )
}

export default Daily
