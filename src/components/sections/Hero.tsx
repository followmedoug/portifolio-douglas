import { Github, Linkedin } from 'lucide-react'
import { PERSONAL_INFO } from '@/constants/data'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 px-6 overflow-hidden max-w-317.5 mx-auto"
    >
      {/* Green glow blob */}
      <div className="absolute -top-32 right-0 w-96 h-96 rounded-full pointer-events-none bg-primary-glow-sm blur-[100px]" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start w-full relative z-10">
        {/* Left: Text */}
        <div className="order-2 lg:order-1">
          <span className="block text-xs font-bold tracking-widest mb-4 uppercase text-primary font-label">
            SENIOR FRONT-END ENGINEER
          </span>

          <h1 className="text-[2.5rem] md:text-[3rem] font-extrabold leading-tight tracking-[-0.04em] text-white mb-6 font-heading">
            {PERSONAL_INFO.tagline}
          </h1>

          <p className="text-lg mb-10 max-w-lg leading-relaxed text-on-surface-variant font-body">
            {PERSONAL_INFO.bio[0]}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contato"
              className="px-8 py-4 rounded-full font-bold text-base hover:scale-105 transition-transform active:scale-95 bg-[#4cf479] text-[#003913] font-heading"
            >
              Vamos Trabalhar Juntos
            </a>
            <a
              href="#projetos"
              className="px-8 py-4 rounded-full font-bold text-base text-white hover:bg-white/5 transition-colors border border-outline-variant font-heading"
            >
              Ver Projetos
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5 mt-8">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right: Avatar */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative z-10">
            <img
              src="/avatar.jpeg"
              alt={`Foto de ${PERSONAL_INFO.name}`}
              className="max-w-full rounded-xl block"
              onError={(e) => {
                const t = e.target as HTMLImageElement
                t.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(PERSONAL_INFO.name)}&size=400&background=1ed760&color=003913`
              }}
            />
            {/* Glow behind avatar */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 rounded-full -z-10 pointer-events-none bg-primary-glow blur-[80px]" />
          </div>
        </div>
      </div>
    </section>
  )
}
