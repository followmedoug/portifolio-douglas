import { SKILLS } from '@/constants/data'
import { LogoLoop } from '@/components/ui/LogoLoop'

// Logo URLs das tecnologias (usando devicons CDN)
const TECH_LOGOS: Record<string, string> = {
  'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'TailwindCSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'TanStack Query': 'https://tanstack.com/favicon.png',
  'TanStack Router': 'https://tanstack.com/favicon.png',
  'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg',
}

// Logos que precisam de invert para ficarem visíveis em fundo escuro
const INVERT_LOGOS = new Set(['Express', 'Next.js'])

const ALL_SKILLS = [...SKILLS.frontend, ...SKILLS.backend].map((skill) => ({
  name: skill.name,
  logo: TECH_LOGOS[skill.name] ?? '',
  invert: INVERT_LOGOS.has(skill.name),
}))

export function Skills() {
  return (
    <section id="habilidades" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary">Habilidades</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
          <p className="text-muted-foreground">Tecnologias que uso no dia a dia</p>
        </div>

        <LogoLoop items={ALL_SKILLS} speed={35} pauseOnHover />
      </div>
    </section>
  )
}
