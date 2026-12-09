import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { personalInfo } from '../data'
import { ArrowIcon, DownloadIcon, GithubIcon, MailIcon, PinIcon, WhatsAppIcon } from './Icons'

const highlights = [
  { value: '2', label: 'perfiles' },
  { value: '+5', label: 'proyectos' },
  { value: 'B1', label: 'inglés' },
  { value: 'UTS', label: 'formación' },
]

export function Hero() {
  const [copied, setCopied] = useState(false)
  const portraitRef = useRef<HTMLDivElement>(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  const movePortrait = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = portraitRef.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    element.style.setProperty('--tilt-x', `${(y - 0.5) * -9}deg`)
    element.style.setProperty('--tilt-y', `${(x - 0.5) * 11}deg`)
    element.style.setProperty('--glow-x', `${x * 100}%`)
    element.style.setProperty('--glow-y', `${y * 100}%`)
  }

  const resetPortrait = () => {
    const element = portraitRef.current
    if (!element) return
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
    element.style.setProperty('--glow-x', '50%')
    element.style.setProperty('--glow-y', '32%')
  }

  return (
    <section className="hero container" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow" data-reveal>
          <span className="pulse-dot" /> Disponible para trabajar
        </div>

        <h1 data-reveal aria-label={`Hola, soy ${personalInfo.shortName}`}>
          Hola, soy{' '}
          <span className="gradient-text holo-name" data-text={personalInfo.shortName} aria-hidden="true">
            {personalInfo.shortName}
          </span>
        </h1>

        <p className="hero-roles" data-reveal>
          Desarrollador <strong>Frontend Jr.</strong> <span aria-hidden="true">·</span> Analista de{' '}
          <strong>Datos e IA Jr.</strong>
        </p>

        <p className="hero-description" data-reveal>
          Construyo interfaces web claras y fáciles de usar, y transformo datos en hallazgos útiles.
          Tecnólogo en desarrollo de sistemas informáticos y estudiante de Ingeniería de Sistemas,
          siempre en busca de nuevos retos para seguir aprendiendo.
        </p>

        <div className="hero-location" data-reveal>
          <PinIcon width={16} height={16} /> {personalInfo.location}
        </div>

        <div className="hero-actions" data-reveal>
          <a className="button button-primary" href="#proyectos">
            Ver proyectos <ArrowIcon width={16} height={16} />
          </a>
          <a className="button button-secondary" href="#contacto">
            Contactarme
          </a>
        </div>

        <div className="cv-actions" data-reveal>
          <a className="cv-quick" href={personalInfo.cv.frontend} download>
            <span className="cv-quick-icon">
              <DownloadIcon width={17} height={17} />
            </span>
            <span>
              <strong>CV Frontend</strong>
              <small>Perfil de desarrollador</small>
            </span>
          </a>
          <a className="cv-quick" href={personalInfo.cv.data} download>
            <span className="cv-quick-icon">
              <DownloadIcon width={17} height={17} />
            </span>
            <span>
              <strong>CV Datos e IA</strong>
              <small>Perfil de analista</small>
            </span>
          </a>
        </div>

        <div className="social-row" data-reveal>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon /> <span>GitHub</span>
          </a>
          <button type="button" onClick={copyEmail} aria-label="Copiar correo electrónico">
            <MailIcon /> <span aria-live="polite">{copied ? '¡Copiado!' : 'Copiar correo'}</span>
          </button>
          <a href={personalInfo.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <WhatsAppIcon /> <span>WhatsApp</span>
          </a>
        </div>

        <div className="hero-highlights" data-reveal>
          {highlights.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual" data-reveal>
        <div className="portrait-aura" aria-hidden="true" />
        <div className="hud-orbit" aria-hidden="true" />
        <div className="hud-scan" aria-hidden="true" />
        <div className="orbit orbit-one" aria-hidden="true" />
        <div className="orbit orbit-two" aria-hidden="true" />
        <span className="hud-tag hud-tag-top" aria-hidden="true">SYS://PORTFOLIO</span>
        <span className="hud-tag hud-tag-bottom" aria-hidden="true">STATUS: ONLINE</span>
        <span className="spark spark-one" aria-hidden="true">✦</span>
        <span className="spark spark-two" aria-hidden="true">✦</span>

        <div
          className="portrait-frame"
          ref={portraitRef}
          onPointerMove={movePortrait}
          onPointerLeave={resetPortrait}
        >
          <div className="portrait-media">
            <picture>
              <source srcSet="./images/oscar-portrait.webp" type="image/webp" />
              <img
                src="./images/oscar-portrait.jpg"
                alt={`Retrato de ${personalInfo.name}`}
                width={1000}
                height={1000}
                decoding="async"
              />
            </picture>
          </div>
          <span className="portrait-shine" aria-hidden="true" />
          <span className="portrait-status">
            <span className="pulse-dot" /> Open to work
          </span>
          <span className="portrait-label">Frontend · Data</span>
        </div>

        <span className="floating-chip chip-react" aria-hidden="true">React</span>
        <span className="floating-chip chip-python" aria-hidden="true">Python</span>
        <span className="floating-chip chip-sql" aria-hidden="true">SQL</span>

        <div className="visual-code" aria-hidden="true">
          <span className="code-line"><i>const</i> perfil = {'{'}</span>
          <span className="code-line">&nbsp;&nbsp;frontend: <em>true</em>,</span>
          <span className="code-line">&nbsp;&nbsp;data: <em>true</em>,</span>
          <span className="code-line">{'}'}</span>
        </div>
      </div>
    </section>
  )
}
