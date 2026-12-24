import { Link } from 'react-router-dom'

interface SiteHeaderProps {
  brand: string
  links: { href: string; label: string }[]
  isNight: boolean
  onToggle: () => void
}

/** Header shared by the destination sites. */
function SiteHeader({ brand, links, isNight, onToggle }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/45 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="font-serif text-xl text-white hover:text-white">
          {brand}
        </a>
        <nav className="hidden gap-6 text-sm md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-white/80 hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={isNight}
            className="rounded-full border border-white/30 px-3 py-1.5 hover:bg-white/10"
          >
            {isNight ? '☀ Day view' : '☾ Night view'}
          </button>
          <Link to="/" className="text-white/70 hover:text-white">
            Exit
          </Link>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
