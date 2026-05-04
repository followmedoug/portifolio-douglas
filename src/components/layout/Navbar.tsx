import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { PERSONAL_INFO } from '@/constants/data'

const NAV_LINKS = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
        ? 'bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800/50 shadow-2xl'
        : 'bg-transparent'
        }`}
      style={{ boxShadow: scrolled ? '0 0 40px rgba(76,244,121,0.03)' : 'none' }}
    >
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 h-16">
        <a
          href="#hero"
          className="text-lg font-black tracking-tighter text-white"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors tracking-tight"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden md:inline-flex items-center px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform duration-200 active:scale-95"
            style={{ backgroundColor: '#1ed760', color: '#003913', fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Fale comigo
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-neutral-400 hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800/50">
          <ul className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contato"
                className="inline-flex items-center px-6 py-2 rounded-full font-bold text-sm"
                style={{ backgroundColor: '#1ed760', color: '#003913' }}
                onClick={() => setMenuOpen(false)}
              >
                Fale comigo
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
