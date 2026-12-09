import { useMemo, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { projects, type ProjectFilter } from '../data'
import { ArrowIcon, CodeIcon } from './Icons'

const filters: { label: string; value: ProjectFilter }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Datos e IA', value: 'data' },
]

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const visibleProjects = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.profile === filter)),
    [filter],
  )

  const moveSpotlight = (event: ReactPointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <section className="section container" id="proyectos">
      <div className="section-heading" data-reveal>
        <span className="section-number">02 / Proyectos</span>
        <h2>Proyectos</h2>
        <p>
          Una selección de trabajos de frontend y de análisis de datos. Estoy actualizando el
          portafolio con nuevos proyectos: ¡estoy trabajando en más!
        </p>
      </div>

      <div className="filters" role="group" aria-label="Filtrar proyectos" data-reveal>
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? 'filter-button is-active' : 'filter-button'}
            onClick={() => setFilter(item.value)}
            aria-pressed={filter === item.value}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <article
            className="project-card"
            key={project.id}
            style={
              {
                '--accent': project.accent,
                animationDelay: `${index * 70}ms`,
              } as CSSProperties
            }
            onPointerMove={moveSpotlight}
          >
            <div className="project-thumbnail">
              <span className="thumbnail-grid" aria-hidden="true" />
              <span className="thumbnail-initials">{project.initials}</span>
              <span className="thumbnail-category">{project.category}</span>
            </div>

            <div className="project-body">
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            <footer className="project-footer">
              <span className={`project-profile ${project.profile}`}>
                {project.profile === 'frontend' ? 'Frontend' : 'Datos e IA'}
              </span>
              {project.link ? (
                <a href={project.link.href} target="_blank" rel="noreferrer">
                  <CodeIcon width={16} height={16} /> {project.link.label}
                  <ArrowIcon width={14} height={14} />
                </a>
              ) : (
                <a href="#contacto" aria-label={`Más info sobre ${project.title}`}>
                  Más info <ArrowIcon width={14} height={14} />
                </a>
              )}
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
