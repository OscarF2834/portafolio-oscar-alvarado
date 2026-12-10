import type { CSSProperties } from 'react'
import { diplomas } from '../data'
import { ArrowIcon, AwardIcon } from './Icons'

export function Diplomas() {
  return (
    <section className="section container" id="diplomas">
      <div className="section-heading" data-reveal>
        <span className="section-number">04 / Diplomas</span>
        <h2>Diplomas y certificados</h2>
        <p>
          Títulos oficiales que respaldan mi formación técnica, tecnológica y de bachillerato. Cada
          tarjeta incluye una vista previa del documento y el acceso al PDF original.
        </p>
      </div>

      <div className="diploma-grid">
        {diplomas.map((diploma, index) => (
          <article
            className="diploma-card"
            key={diploma.id}
            data-reveal
            style={
              {
                '--diploma-accent': diploma.accent,
                animationDelay: `${index * 90}ms`,
              } as CSSProperties
            }
          >
            <span className="diploma-glow" aria-hidden="true" />

            <a
              className="diploma-preview"
              href={diploma.document}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir el diploma en PDF: ${diploma.title}`}
            >
              <img
                src={diploma.preview}
                alt={`Vista previa del diploma: ${diploma.title}`}
                loading="lazy"
                decoding="async"
              />
              <span className="diploma-preview-action">
                <span>Ver diploma</span>
                <ArrowIcon width={14} height={14} />
              </span>
            </a>

            <div className="diploma-content">
              <div className="diploma-top">
                <span className="diploma-icon">
                  <AwardIcon />
                </span>
                <span className="diploma-status">Título obtenido</span>
              </div>

              <h3>{diploma.title}</h3>

              <div className="diploma-institution">
                <span className="diploma-logo">
                  <img
                    src={diploma.institutionLogo}
                    alt={`Logo de ${diploma.institution}`}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="diploma-institution-copy">
                  <strong>{diploma.institution}</strong>
                  <span>
                    {diploma.location} · {diploma.date}
                  </span>
                </span>
              </div>

              <p>{diploma.description}</p>

              <div className="diploma-tags">
                {diploma.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="diploma-note" data-reveal>
        <span className="diploma-note-icon" aria-hidden="true">
          ◎
        </span>
        <p>
          <strong>Documentos oficiales.</strong> Haz clic en cualquier vista previa para abrir el
          diploma completo en PDF.
        </p>
      </div>
    </section>
  )
}
