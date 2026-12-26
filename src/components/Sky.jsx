import skyClear from '../assets/sky-clear.webp'
import skyRain from '../assets/sky-rain.webp'

// Photo header with a flat scrim that keeps white text readable over bright cloud.
function Sky({ rainy = false, night = false, full = false, children }) {
  return (
    <header className={`relative isolate flex overflow-hidden ${full ? 'min-h-dvh' : ''}`}>
      <img
        src={rainy ? skyRain : skyClear}
        alt=""
        width={rainy ? 1920 : 1280}
        height={rainy ? 1080 : 853}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className={`absolute inset-0 -z-10 ${night ? 'bg-bg/80' : 'bg-bg/65'}`} />
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-end px-4 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-24">
        {children}
      </div>
    </header>
  )
}

export default Sky
