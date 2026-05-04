import { ExternalLink, Github } from 'lucide-react'
import { PROJECTS } from '@/constants/data'
import { BorderGlow } from '@/components/ui/BorderGlow'

export function Projects() {
  return (
    <section id="projetos" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Meus <span className="text-primary">Projetos</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
          <p className="text-muted-foreground">Uma seleção dos projetos que desenvolvi</p>
        </div>

        {PROJECTS.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground text-lg">
              Projetos em breve — sendo deployados gradualmente 🚀
            </p>
          </div>
        ) : (
          /* Bento Grid Layout — cards com Border Glow */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
            {PROJECTS.map((project) => (
              <BorderGlow
                key={project.id}
                className={project.featured ? 'md:col-span-2' : ''}
              >
                {/* Thumbnail */}
                {project.thumbnail && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.thumbnail}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-6 space-y-4">
                  {project.featured && (
                    <span className="text-xs bg-primary/10 text-primary border border-primary/20 rounded-full px-2.5 py-0.5">
                      ⭐ Destaque
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-primary/10 text-primary border border-primary/20 rounded-full px-2.5 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 h-9 px-3 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 h-9 px-3 rounded-full border border-input bg-background text-foreground text-xs font-medium hover:bg-accent transition-colors"
                      >
                        <Github className="h-3 w-3" />
                        Código
                      </a>
                    )}
                  </div>
                </div>
              </BorderGlow>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}