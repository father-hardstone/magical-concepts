import { useLayoutEffect, useRef, useState } from 'react'
import SiteHeader from '../../components/SiteHeader'

const sights = [
  ['Colosseum', 'Ancient Rome', 'The great amphitheatre, completed in AD 80. Book a timed ticket ahead.'],
  ['Roman Forum and Palatine', 'Ancient Rome', 'Temples, arches and the hill where emperors built their palaces.'],
  ['Pantheon', 'Historic centre', 'A temple turned church, under a dome with an open eye to the sky.'],
  ['Trevi Fountain', 'Historic centre', 'Baroque theatre in stone. Come early or late to avoid the crowds.'],
  ['Vatican Museums', 'Vatican City', 'Long galleries that lead to the Sistine Chapel. Cover shoulders and knees.'],
  ['Trastevere', 'West of the Tiber', 'Cobbled lanes and trattorias that fill up after sunset.'],
]

const days = [
  {
    title: 'Ancient Rome',
    stops: [['Morning', 'Colosseum, at opening time'], ['Afternoon', 'Roman Forum and Palatine Hill'], ['Evening', 'Dinner in Monti']],
  },
  {
    title: 'The centre on foot',
    stops: [['Morning', 'Trevi Fountain, then the Spanish Steps'], ['Afternoon', 'Pantheon and Piazza Navona'], ['Evening', 'Gelato and a slow walk to Campo de’ Fiori']],
  },
  {
    title: 'Across the river',
    stops: [['Morning', 'Vatican Museums and Sistine Chapel'], ['Afternoon', 'St Peter’s Basilica and Castel Sant’Angelo'], ['Evening', 'Trastevere']],
  },
]

const tips = [
  ['Getting in', 'From Fiumicino airport, the Leonardo Express train runs to Termini station in about half an hour.'],
  ['When to go', 'April to June and September to October are mild. August is hot, and some family businesses close.'],
  ['Money', 'Rome uses the euro. Cards are widely accepted, but carry some coins.'],
  ['Water', 'The small street fountains, called nasoni, give free drinking water. Bring a bottle.'],
]

const links = [
  { href: '#sights', label: 'Sights' },
  { href: '#itinerary', label: 'Three days' },
  { href: '#know', label: 'Before you go' },
]

// celestial-disk.png: width / height, and how far down its horizon sits
const DISK_ASPECT = 3686 / 3923
const DISK_HORIZON = 0.484

/**
 * Sizes the sky disk so its edges never show while it turns: the circle that fits
 * inside the image, centred on the horizon, has to reach the hero's far corners.
 * No bigger than that, so the sun and moon stay on screen.
 */
function useSkyDisk(horizonAt: { narrow: number; wide: number }) {
  const ref = useRef<HTMLElement>(null)
  const [disk, setDisk] = useState({ top: 0, width: 0, height: 0 })
  const { narrow, wide } = horizonAt

  useLayoutEffect(() => {
    const hero = ref.current
    if (!hero) return
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = hero
      // the horizon follows the screen height: the hero itself can be taller
      const top = Math.min(h, window.innerHeight) * (w < 640 ? narrow : wide)
      const reach = Math.hypot(w / 2, Math.max(top, h - top))
      const height = (reach / (DISK_ASPECT / 2)) * 1.01
      setDisk({ top, height, width: height * DISK_ASPECT })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(hero)
    return () => observer.disconnect()
  }, [narrow, wide])

  return { ref, disk }
}

function Rome() {
  const sky = useSkyDisk({ narrow: 0.95, wide: 0.9 })
  const [isNight, setIsNight] = useState(false)
  // the sky disk turns half a circle each time, always the same way
  const [turns, setTurns] = useState(0)
  const [day, setDay] = useState(0)

  const toggle = () => {
    setIsNight(!isNight)
    setTurns(turns + 1)
  }

  return (
    <div
      id="top"
      className={`min-h-screen text-left transition-colors duration-700 ${isNight ? 'bg-[#14111f] text-stone-100' : 'bg-[#fbf6ee] text-stone-900'}`}
    >
      <SiteHeader brand="Seven Hills" links={links} isNight={isNight} onToggle={toggle} />

      <section ref={sky.ref} className="relative h-screen min-h-[640px] overflow-hidden sm:h-[max(100vh,calc(16px+49vw))] bg-[#0d1a33]">
        <div
          aria-hidden
          className="absolute left-1/2 max-w-none bg-cover bg-center transition-transform duration-[2000ms] ease-in-out motion-reduce:transition-none"
          style={{
            ...sky.disk,
            backgroundImage: 'url(/images/rome/celestial-disk.webp)',
            transform: `translate(-50%, -${DISK_HORIZON * 100}%) rotate(${turns * 180}deg)`,
            transformOrigin: `50% ${DISK_HORIZON * 100}%`,
          }}
        />
        {/* at night, hide the daylight half of the disk that sits below the horizon */}
        <div
          aria-hidden
          className={`absolute inset-x-0 bottom-0 transition-opacity duration-[2000ms] ${isNight ? 'opacity-100' : 'opacity-0'}`}
          style={{
            top: sky.disk.top - 40,
            background: 'linear-gradient(to bottom, transparent, #0d1326 180px)',
          }}
        />
        {/*
          The whole photo at full width. Only foreground ground is allowed to drop below
          the hero; on very wide screens the hero grows so the base is never cut.
        */}
        <div className="absolute bottom-0 left-1/2 aspect-[2720/1463] w-full -translate-x-1/2 isolate sm:bottom-[min(0px,calc(max(100vh,16px+49vw)-16px-53.8vw))]">
          {/* plus-lighter adds the two layers, so the building stays solid mid-fade */}
          {['day', 'night'].map((time) => (
            <img
              key={time}
              src={`/images/rome/${time}.webp`}
              alt={time === 'day' ? 'The Colosseum' : ''}
              className={`absolute inset-0 h-full w-full mix-blend-plus-lighter transition-opacity duration-[2000ms] ${
                (time === 'night') === isNight ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 h-[66vh] bg-gradient-to-b from-black/60 to-transparent" />

        <div className="absolute inset-0 mx-auto max-w-6xl sm:bottom-auto px-5 pt-24 text-center text-white lg:text-left [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]">
          <h1 className="font-serif text-5xl leading-[1.05] sm:text-6xl lg:ml-auto lg:max-w-sm">
            {isNight ? 'Rome after dark' : 'Rome, in your own time'}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg lg:mr-0 lg:max-w-sm">
            Two thousand years of streets, squares and ruins, best taken slowly and mostly on foot.
          </p>
          <div className="absolute inset-x-0 bottom-6 flex flex-wrap justify-center gap-3 px-5 sm:static sm:mt-6 sm:px-0 lg:ml-auto lg:max-w-sm lg:justify-start">
            <a href="#itinerary" className="rounded-full bg-[#c2532f] px-6 py-3 font-semibold text-white hover:bg-[#a94526] hover:text-white">
              Plan three days
            </a>
            <a href="#sights" className="rounded-full border border-white/70 px-6 py-3 font-semibold text-white hover:bg-white/10 hover:text-white">
              See the sights
            </a>
          </div>
        </div>
      </section>

      <section id="sights" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
        <h2 className="font-serif text-4xl">What not to miss</h2>
        <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {sights.map(([name, area, text]) => (
            <article key={name} className="border-t-2 border-[#c2532f] py-6">
              <p className="text-sm opacity-60">{area}</p>
              <h3 className="mt-1 font-serif text-2xl">{name}</h3>
              <p className="mt-2 leading-relaxed opacity-80">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="itinerary" className={`scroll-mt-16 py-20 ${isNight ? 'bg-white/5' : 'bg-[#f0e4d2]'}`}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-serif text-4xl">Three days in Rome</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {days.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={day === index}
                onClick={() => setDay(index)}
                className={`rounded-full border px-4 py-2 text-sm ${day === index ? 'border-[#c2532f] bg-[#c2532f] text-white' : 'border-current'}`}
              >
                Day {index + 1}
              </button>
            ))}
          </div>
          <h3 className="mt-8 font-serif text-2xl">{days[day].title}</h3>
          <dl className="mt-3">
            {days[day].stops.map(([time, stop]) => (
              <div key={time} className="flex gap-6 border-b border-current/15 py-4">
                <dt className="w-24 shrink-0 text-sm font-semibold uppercase tracking-wide opacity-60">{time}</dt>
                <dd>{stop}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="know" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
        <h2 className="font-serif text-4xl">Before you go</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {tips.map(([title, text]) => (
            <div key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed opacity-80">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-current/15 px-5 py-10 text-center text-sm opacity-60">
        Seven Hills is a concept website, not an official tourism office. Check opening times and ticket rules before you visit.
      </footer>
    </div>
  )
}

export default Rome
