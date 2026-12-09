import { timeline } from '../data'

export function Profile() {
  return (
    <section className="section container" id="perfil">
      <div className="section-heading" data-reveal>
        <span className="section-number">01 / Perfil</span>
        <h2>Perfil profesional</h2>
        <p>
          Dos caminos complementarios: crear experiencias web sólidas y encontrar historias en los
          datos. Así se ve mi recorrido.
        </p>
      </div>

      <div className="profile-layout">
        <ol className="timeline" data-reveal>
          {timeline.map((item, index) => (
            <li className="timeline-item" key={`${item.title}-${index}`}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3>{item.title}</h3>
                  <time>{item.period}</time>
                </div>
                <p className="timeline-org">{item.organization}</p>
                <p className="timeline-description">{item.description}</p>
                {item.profile && (
                  <span className={`tag tag-${item.profile}`}>
                    {item.profile === 'frontend' ? 'Frontend' : 'Datos e IA'}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>

        <aside className="progress-card" data-reveal>
          <div className="progress-icon" aria-hidden="true">↗</div>
          <h3>En progreso</h3>
          <p>
            Sigo formándome de forma constante. Estos son los frentes que tengo activos ahora mismo.
          </p>
          <ul>
            <li>
              <span>Ingeniería de Sistemas</span>
              <small>Feb 2025 · en curso</small>
            </li>
            <li>
              <span>Inglés B1</span>
              <small>Ampliando vocabulario y conversación</small>
            </li>
            <li>
              <span>Java y Spring Boot</span>
              <small>En aprendizaje</small>
            </li>
            <li>
              <span>Nuevos proyectos</span>
              <small>Frontend y análisis de datos</small>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
