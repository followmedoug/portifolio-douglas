import { EXPERIENCE } from '@/constants/data'
import { BorderGlow } from '@/components/ui/BorderGlow'

export function Experience() {
  return (
    <section id="experiencia" className="py-32 px-6" style={{ backgroundColor: '#1c1b1b' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span
            className="text-xs font-bold tracking-widest uppercase block mb-3"
            style={{ color: '#4cf479', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            TRAJETÓRIA
          </span>
          <h2
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif", letterSpacing: '-0.02em' }}
          >
            Jornada profissional
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{ backgroundColor: '#3c4a3c' }}
          />

          <div className="space-y-10">
            {EXPERIENCE.map((exp, index) => (
              <div key={index} className="relative flex gap-8 pl-16">
                {/* Dot */}
                <div
                  className="absolute left-6 -translate-x-1/2 top-6 w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: exp.current ? '#4cf479' : '#3c4a3c',
                    border: `2px solid ${exp.current ? '#4cf479' : '#859583'}`,
                    boxShadow: exp.current ? '0 0 12px rgba(76,244,121,0.5)' : 'none',
                  }}
                />

                {/* Card */}
                <BorderGlow
                  className="flex-1"
                  backgroundColor="rgba(24,24,24,0.6)"
                  borderRadius={16}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3
                        className="text-lg font-bold text-white"
                        style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                      >
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span
                          className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap"
                          style={{
                            backgroundColor: 'rgba(76,244,121,0.1)',
                            color: '#4cf479',
                            border: '1px solid rgba(76,244,121,0.2)',
                            fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          ATUAL
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#4cf479' }}>
                      {exp.role}
                    </p>
                    <p
                      className="text-xs mb-3 tracking-wide"
                      style={{ color: '#859583', fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {exp.period}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: '#bbcbb8', fontFamily: "'Inter', sans-serif" }}
                    >
                      {exp.description}
                    </p>
                  </div>
                </BorderGlow>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
