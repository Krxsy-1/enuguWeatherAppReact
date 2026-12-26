import {
  WiCloudy,
  WiDayCloudy,
  WiDaySunny,
  WiFog,
  WiNightAltCloudy,
  WiNightClear,
  WiRain,
  WiShowers,
  WiSnow,
  WiSprinkle,
  WiThunderstorm,
} from 'react-icons/wi'

// WMO weather codes: https://open-meteo.com/en/docs
export function describe(code, isDay = true) {
  if (code === 0) return { label: 'Clear sky', Icon: isDay ? WiDaySunny : WiNightClear }
  if (code === 1) return { label: 'Mostly clear', Icon: isDay ? WiDaySunny : WiNightClear }
  if (code === 2) return { label: 'Partly cloudy', Icon: isDay ? WiDayCloudy : WiNightAltCloudy }
  if (code === 3) return { label: 'Overcast', Icon: WiCloudy }
  if (code <= 48) return { label: 'Fog', Icon: WiFog }
  if (code <= 57) return { label: 'Drizzle', Icon: WiSprinkle }
  if (code <= 61) return { label: 'Light rain', Icon: WiRain }
  if (code <= 63) return { label: 'Rain', Icon: WiRain }
  if (code <= 67) return { label: 'Heavy rain', Icon: WiRain }
  if (code <= 77) return { label: 'Snow', Icon: WiSnow }
  if (code <= 82) return { label: 'Rain showers', Icon: WiShowers }
  if (code <= 86) return { label: 'Snow showers', Icon: WiSnow }
  return { label: 'Thunderstorm', Icon: WiThunderstorm }
}

export const isWet = (code) => code >= 51
