import {
  WiCloudy,
  WiDayCloudy,
  WiDaySunny,
  WiDust,
  WiFog,
  WiNightAltCloudy,
  WiNightClear,
  WiRain,
  WiSmoke,
  WiSnow,
  WiSprinkle,
  WiThunderstorm,
} from 'react-icons/wi'

// Condition ids: https://openweathermap.org/weather-conditions
function pickIcon(id, isDay) {
  if (id < 300) return WiThunderstorm
  if (id < 400) return WiSprinkle
  if (id < 600) return WiRain
  if (id < 700) return WiSnow
  if (id === 711) return WiSmoke
  if ([721, 731, 751, 761].includes(id)) return WiDust
  if (id < 800) return WiFog
  if (id === 800) return isDay ? WiDaySunny : WiNightClear
  if (id <= 802) return isDay ? WiDayCloudy : WiNightAltCloudy
  return WiCloudy
}

export const isDaytime = (condition) => condition.icon.endsWith('d')

export const isWet = (condition) => condition.id < 700

export function describe(condition, isDay = isDaytime(condition)) {
  const { id, description } = condition
  return {
    label: description[0].toUpperCase() + description.slice(1),
    Icon: pickIcon(id, isDay),
  }
}
