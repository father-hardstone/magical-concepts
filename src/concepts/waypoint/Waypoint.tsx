import { useEffect, useState } from 'react'
import SiteHeader from '../../components/SiteHeader'
import { photo, places, type Place } from './places'

const regions = ['All', 'Asia', 'Europe', 'Middle East', 'Americas'] as const

const faqs = [
  ['Can I book a trip here?', 'No. Waypoint is a design concept, so nothing is sold and no details are collected.'],
  ['How long should I allow?', 'Three days covers each sample route comfortably. Add travel time on either side.'],
  ['Do I need a visa?', 'It depends on your passport and destination. Check the official embassy guidance before you plan.'],
]

const links = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#planner', label: 'Trip planner' },
  { href: '#questions', label: 'Questions' },
]

function Waypoint() {
  const [isNight, setIsNight] = useState(false)
  const [slide, setSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [region, setRegion] = useState<(typeof regions)[number]>('All')
  const [chosen, setChosen] = useState<Place>(places[0])

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => setSlide((n) => (n + 1) % places.length), 6000)
    return () => clearInterval(timer)
  }, [isPlaying, slide])

  const featured = places[slide]
  const shown = places.filter((place) => region === 'All' || place.region === region)

  const planTrip = (place: Place) => {
    setChosen(place)
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      id="top"
      className={`min-h-screen text-left transition-colors duration-700 ${isNight ? 'bg-[#0b1524] text-slate-100' : 'bg-[#f6f2ea] text-slate-900'}`}
    >
      <SiteHeader brand="Waypoint" links={links} isNight={isNight} onToggle={() => setIsNight(!isNight)} />

      <section className="relative flex min-h-screen items-end overflow-hidden bg-slate-800">
        {places.map((place, index) => (
          <div
            key={place.id}
            aria-hidden
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === slide ? 'opacity-100' : 'opacity-0'}`}
            // only fetch the current photo and its neighbours
            style={
              Math.abs(index - slide) <= 1 || Math.abs(index - slide) === places.length - 1
                ? { backgroundImage: `url(${photo(place, isNight)})` }
                : undefined
            }
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-10 pt-32 text-white">
          <p className="text-sm text-amber-300">{featured.city}</p>
          <h1 className="mt-2 max-w-2xl font-serif text-5xl leading-[1.05] sm:text-7xl">
            Go and see it for yourself.
          </h1>
          <p className="mt-4 max-w-lg text-lg text-white/85">
            {featured.name}. {featured.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => planTrip(featured)}
              className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-300"
            >
              Plan this trip
            </button>
            <a href="#destinations" className="rounded-full border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10 hover:text-white">
              All destinations
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-1">
            {places.map((place, index) => (
              <button
                key={place.id}
                type="button"
                aria-label={`Show ${place.name}`}
                aria-current={index === slide}
                onClick={() => setSlide(index)}
                className="py-3"
              >
                <span className={`block h-1 rounded transition-all ${index === slide ? 'w-10 bg-white' : 'w-5 bg-white/40'}`} />
              </button>
            ))}
            <button type="button" onClick={() => setIsPlaying(!isPlaying)} className="ml-3 text-sm text-white/80 underline">
              {isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
        <h2 className="font-serif text-4xl">Where to next</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {regions.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={region === name}
              onClick={() => setRegion(name)}
              className={`rounded-full border px-4 py-1.5 text-sm ${
                region === name ? 'border-amber-500 bg-amber-400 text-slate-900' : 'border-current opacity-70 hover:opacity-100'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((place) => (
            <article key={place.id} className={`overflow-hidden rounded-2xl ${isNight ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
              <img src={photo(place, isNight)} alt={`${place.name} ${isNight ? 'at night' : 'by day'}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <p className="text-sm opacity-60">{place.city}</p>
                <h3 className="mt-1 font-serif text-2xl">{place.name}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">{place.summary}</p>
                <button type="button" onClick={() => planTrip(place)} className="mt-4 text-sm font-semibold underline underline-offset-4">
                  See a 3-day route
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="planner" className={`scroll-mt-16 py-20 ${isNight ? 'bg-white/5' : 'bg-[#10243e] text-white'}`}>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl">Three days, sketched out</h2>
            <label className="mt-6 block text-sm">
              Destination
              <select
                value={chosen.id}
                onChange={(event) => setChosen(places.find((place) => place.id === event.target.value) ?? places[0])}
                className="mt-2 block w-full max-w-sm rounded-lg border border-white/30 bg-white px-3 py-2.5 text-slate-900"
              >
                {places.map((place) => (
                  <option key={place.id} value={place.id}>
                    {place.name}, {place.city}
                  </option>
                ))}
              </select>
            </label>
            <p className="mt-5 text-sm opacity-80">
              Best months: <strong>{chosen.season}</strong>
            </p>
          </div>
          <ol className="space-y-4">
            {chosen.plan.map((step, index) => (
              <li key={step} className="flex gap-4 border-b border-white/15 pb-4">
                <span className="font-serif text-2xl text-amber-300">{index + 1}</span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="questions" className="mx-auto max-w-3xl scroll-mt-16 px-5 py-20">
        <h2 className="font-serif text-4xl">Good to know</h2>
        {faqs.map(([question, answer]) => (
          <details key={question} className="border-b border-current/20 py-4">
            <summary className="cursor-pointer font-semibold">{question}</summary>
            <p className="mt-2 opacity-80">{answer}</p>
          </details>
        ))}
      </section>

      <footer className="px-5 pb-10 text-center text-sm opacity-60">
        Waypoint is a concept website, not a travel company. Check opening times with each site before you go.
      </footer>
    </div>
  )
}

export default Waypoint
