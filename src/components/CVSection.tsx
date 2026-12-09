import { personalInfo } from '../data'
import { ArrowIcon, CodeIcon, DownloadIcon, ChartIcon } from './Icons'

const cvs = [
  {
    profile: 'Frontend',
    title: 'Desarrollador Frontend Jr.',
    description:
      'React (intermedio–avanzado), TypeScript, JavaScript, HTML, CSS y WordPress. Incluye proyectos, estudios y datos de contacto.',
    href: personalInfo.cv.frontend,
    icon: <CodeIcon />,
    tags: ['React', 'TypeScript', 'CSS'],
    className: 'cv-frontend',
  },
  {
    profile: 'Datos e IA',
    title: 'Analista de Datos Jr. e IA',
    description:
      'Python, SQL, Pandas, NumPy, Spark, WEKA y machine learning. Incluye proyectos de análisis y formación académica.',
    href: personalInfo.cv.data,
    icon: <ChartIcon />,
    tags: ['Python', 'SQL', 'ML'],
    className: 'cv-data',
  },
]

export function CVSection() {
  return (
    <section className="section container cv-section" id="cv">
      <div className="section-heading" data-reveal>
        <span className="section-number">05 / Hojas de vida</span>
        <h2>Hojas de vida</h2>
        <p>
          Dos versiones de mi perfil, listas para descargar en PDF. Elige la que mejor se ajuste a
          la oportunidad o al proyecto.
        </p>
      </div>

      <div className="cv-grid">
        {cvs.map((cv) => (
          <a
            className={`cv-card ${cv.className}`}
            key={cv.profile}
            href={cv.href}
            download
            data-reveal
          >
            <span className="cv-card-glow" aria-hidden="true" />
            <div className="cv-card-top">
              <span className="cv-card-icon">{cv.icon}</span>
              <span className="cv-card-profile">{cv.profile}</span>
            </div>
            <h3>{cv.title}</h3>
            <p>{cv.description}</p>
            <div className="cv-card-tags">
              {cv.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="cv-card-action">
              <span>
                <DownloadIcon width={17} height={17} /> Descargar PDF
              </span>
              <ArrowIcon width={17} height={17} />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
