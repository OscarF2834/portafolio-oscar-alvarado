import { AwardIcon, ChartIcon, SparklesIcon } from './Icons'

const categories = [
  {
    icon: <AwardIcon />,
    title: 'Certificaciones técnicas',
    description:
      'Certificados de cursos y programas de desarrollo frontend, fundamentos de programación y herramientas del ecosistema web.',
    tags: ['Frontend', 'Web', 'Dev'],
  },
  {
    icon: <ChartIcon />,
    title: 'Datos e inteligencia artificial',
    description:
      'Diplomas de análisis de datos, machine learning, procesamiento distribuido y aplicación de IA a problemas reales.',
    tags: ['Datos', 'IA', 'ML'],
  },
  {
    icon: <SparklesIcon />,
    title: 'Cursos y reconocimientos',
    description:
      'Participaciones, cursos complementarios y logros académicos que complementan mi formación profesional.',
    tags: ['Cursos', 'Logros'],
  },
]

export function Diplomas() {
  return (
    <section className="section container" id="diplomas">
      <div className="section-heading" data-reveal>
        <span className="section-number">04 / Diplomas</span>
        <h2>Diplomas y certificados</h2>
        <p>
          Estoy reuniendo los certificados de mi formación. Este espacio quedará reservado para
          compartirlos muy pronto, organizados por área.
        </p>
      </div>

      <div className="diploma-grid">
        {categories.map((category) => (
          <article className="diploma-card" key={category.title} data-reveal>
            <span className="diploma-glow" aria-hidden="true" />
            <div className="diploma-top">
              <span className="diploma-icon">{category.icon}</span>
              <span className="pending-pill">Próximamente</span>
            </div>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <div className="diploma-tags">
              {category.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="diploma-note" data-reveal>
        <span className="diploma-note-icon" aria-hidden="true">◎</span>
        <p>
          <strong>Espacio en preparación.</strong> A medida que reúna los diplomas, los añadiré aquí
          con su fecha, institución y enlace de verificación.
        </p>
      </div>
    </section>
  )
}
