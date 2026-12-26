export const degrees = (value) => `${Math.round(value) || 0}°`

export function clock(time) {
  const [hour, minute] = time.slice(11, 16).split(':').map(Number)
  const suffix = hour < 12 ? 'am' : 'pm'
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')}${suffix}`
}

export const hourLabel = (time) => clock(time).replace(':00', '')

export const weekday = (date, style = 'long') =>
  new Intl.DateTimeFormat('en-GB', { weekday: style, timeZone: 'UTC' }).format(
    new Date(`${date}T12:00:00Z`),
  )

const COMPASS = [
  'north',
  'northeast',
  'east',
  'southeast',
  'south',
  'southwest',
  'west',
  'northwest',
]

export const compass = (angle) => COMPASS[Math.round(angle / 45) % 8]

export function daylight(sunrise, sunset) {
  const minutes = (time) =>
    Number(time.slice(11, 13)) * 60 + Number(time.slice(14, 16))
  const total = minutes(sunset) - minutes(sunrise)
  return `${Math.floor(total / 60)}h\u00a0${total % 60}m`
}

export function rainSummary(hours) {
  const next = hours.slice(0, 12)
  const likely = next.find((hour) => hour.rainChance >= 50)
  if (likely) {
    return likely === next[0]
      ? 'Rain is likely this hour.'
      : `Rain is likely from around ${hourLabel(likely.time)}.`
  }
  const peak = next.reduce((a, b) => (b.rainChance > a.rainChance ? b : a))
  return peak.rainChance >= 20
    ? `A ${peak.rainChance}% chance of rain around ${hourLabel(peak.time)}.`
    : 'Rain is unlikely in the next 12 hours.'
}

export function gustSummary(hours) {
  const peak = Math.max(...hours.slice(0, 12).map((hour) => hour.gust))
  return `Gusts reach ${Math.round(peak)} km/h.`
}

export function feelsLikeNote(feelsLike, temp) {
  const gap = Math.round(feelsLike) - Math.round(temp)
  if (gap === 0) return 'The same as the actual temperature.'
  return `${Math.abs(gap)}° ${gap > 0 ? 'warmer' : 'cooler'} than the actual temperature.`
}

export function pastWeekNote(high, average) {
  const gap = Math.round(high - average)
  if (gap === 0) return 'In line with the past week.'
  return `${Math.abs(gap)}° ${gap > 0 ? 'warmer' : 'cooler'} than the past week, which averaged ${degrees(average)}.`
}
