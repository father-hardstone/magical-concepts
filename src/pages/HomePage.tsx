import { Link } from 'react-router-dom'

const projects = [
  {
    to: '/concepts/waypoint',
    name: 'Waypoint',
    kind: 'Travel website',
    text: 'Eight landmarks, shown by day and by night, with a simple trip planner.',
    image: '/images/carousel/7-japan/day.webp',
    alt: 'The floating torii gate at Itsukushima, Japan',
  },
  {
    to: '/concepts/rome',
    name: 'Seven Hills',
    kind: 'City destination website',
    text: 'A visit to Rome: the sights, a three-day route and what to know before you go.',
    image: '/images/rome/night.webp',
    alt: 'The Colosseum lit at night',
  },
  {
    to: '/concepts/celestial-sky-complication',
    name: 'Celestial Sky',
    kind: 'Interactive simulation',
    text: 'A watch-inspired sky where the sun, moon and stars move in real or fast time.',
    image: '/images/sky-complication/background.jpg',
    alt: 'Close view of an astronomical watch dial',
  },
]

function HomePage() {
  return (
    <div className="min-h-screen bg-[#0e1116] text-left text-[#ece8e1]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-serif text-2xl tracking-tight">Meridian</span>
        <a href="#work" className="text-sm text-[#ece8e1]/70 hover:text-white">
          Work
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="border-b border-white/10 pb-16 pt-14 sm:pt-24">
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            Design studies about <em className="text-[#e3a857]">places</em> and{' '}
            <em className="text-[#8fb4d9]">time</em>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#ece8e1]/70">
            A small collection of web concepts, built to be scrolled, clicked and played with.
          </p>
        </section>

        <section id="work" className="divide-y divide-white/10">
          {projects.map((project, index) => (
            <Link
              key={project.to}
              to={project.to}
              className="group grid items-center gap-6 py-12 text-[#ece8e1] hover:text-[#ece8e1] md:grid-cols-12"
            >
              <div
                className={`overflow-hidden rounded-xl bg-[#1a1f27] md:col-span-7 ${index % 2 ? 'md:order-2' : ''}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading={index ? 'lazy' : 'eager'}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-5 md:px-6">
                <p className="text-sm text-[#e3a857]">{project.kind}</p>
                <h2 className="mt-2 font-serif text-4xl">{project.name}</h2>
                <p className="mt-3 leading-relaxed text-[#ece8e1]/70">{project.text}</p>
                <span className="mt-5 inline-block border-b border-white/40 pb-1 text-sm group-hover:border-[#e3a857]">
                  Open concept →
                </span>
              </div>
            </Link>
          ))}
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-white/10 px-6 py-10 text-sm text-[#ece8e1]/50">
        Meridian. Concept work only.
      </footer>
    </div>
  )
}

export default HomePage
