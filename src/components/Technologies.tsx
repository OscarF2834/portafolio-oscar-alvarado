import { techGroups } from '../data'
import type { CSSProperties } from 'react'

export function Technologies() {
  return (
    <section className="section container" id="tecnologias">
      <div className="section-heading" data-reveal>
        <span className="section-number">03 / Stack</span>
        <h2>Tecnologías</h2>
        <p>
          Herramientas que uso para dar forma a interfaces, explorar y modelar datos, y apoyarme en IA.
        </p>
      </div>

      <div className="tech-card" data-reveal>
        {techGroups.map((group) => (
          <div className="tech-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={`${group.title}-${item.name}`} style={{ '--tech-color': item.color } as CSSProperties}>
                  <span className="tech-icon" aria-hidden="true">
                    <img src={`./logos/${item.icon}.svg`} alt="" width={22} height={22} loading="lazy" />
                  </span>
                  <span className="tech-name">
                    <span>{item.name}</span>
                    {item.level && <small className="tech-level">{item.level}</small>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
