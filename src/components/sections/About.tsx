import { PERSONAL_INFO } from '@/constants/data'

export function About() {
  return (
    <section
      id="sobre"
      className="py-32 px-6"
      style={{ backgroundColor: '#0e0e0e' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Title — sticky left col */}
        <div className="md:col-span-4">
          <h2
            className="text-3xl font-bold text-white md:sticky top-24"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif", letterSpacing: '-0.02em' }}
          >
            O arquiteto por trás do código
          </h2>
        </div>

        {/* Content */}
        <div className="md:col-span-8 space-y-6">
          {PERSONAL_INFO.bio.map((paragraph, index) => (
            <p
              key={index}
              className="text-lg leading-relaxed"
              style={{ color: '#bbcbb8', fontFamily: "'Inter', sans-serif" }}
            >
              {paragraph}
            </p>
          ))}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 pt-8">
            <div>
              <div
                className="text-3xl font-bold"
                style={{ color: '#4cf479', fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                7+
              </div>
              <div
                className="text-xs font-bold tracking-widest uppercase mt-1"
                style={{ color: '#bbcbb8', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Years of Experience
              </div>
            </div>
            <div>
              <div
                className="text-3xl font-bold"
                style={{ color: '#4cf479', fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Remoto
              </div>
              <div
                className="text-xs font-bold tracking-widest uppercase mt-1"
                style={{ color: '#bbcbb8', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {PERSONAL_INFO.location}
              </div>
            </div>
          </div>

          {/* Fav techs */}
          <div className="flex flex-wrap gap-2 pt-2">
            {PERSONAL_INFO.favoriteTechs.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                style={{
                  backgroundColor: 'rgba(76,244,121,0.1)',
                  color: '#4cf479',
                  border: '1px solid rgba(76,244,121,0.2)',
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
