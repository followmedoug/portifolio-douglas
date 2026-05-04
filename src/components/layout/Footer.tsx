import { PERSONAL_INFO } from '@/constants/data'

export function Footer() {
  return (
    <footer
      style={{ backgroundColor: '#0e0e0e', borderTop: '1px solid #1a1a1a' }}
      className="w-full py-12"
    >
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <span
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: '#e5e2e1', fontWeight: 700 }}
          className="text-lg"
        >
          {PERSONAL_INFO.name}
        </span>

        {/* Links */}
        <div className="flex gap-8">
          {[
            { label: 'GitHub', href: PERSONAL_INFO.socials.github },
            { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin },
            { label: 'Currículo', href: '#' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: '#bbcbb8',
                fontSize: '0.875rem',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#4cf479')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#bbcbb8')}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p style={{ fontFamily: "'Inter', sans-serif", color: '#6b7280', fontSize: '0.8125rem' }}>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Desenvolvido com performance.
        </p>
      </div>
    </footer>
  )
}
