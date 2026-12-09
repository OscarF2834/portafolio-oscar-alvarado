import { personalInfo } from '../data'
import { ArrowIcon, ArrowUpIcon, GithubIcon, MailIcon, WhatsAppIcon } from './Icons'

export function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <div className="container">
        <div className="contact-card" data-reveal>
          <div>
            <span className="section-number">06 / Contacto</span>
            <h2>¿Hablemos?</h2>
            <p>
              Estoy disponible para proyectos de frontend, análisis de datos o colaboraciones donde
              pueda aportar y seguir aprendiendo.
            </p>
          </div>
          <div className="contact-links">
            <a href={`mailto:${personalInfo.email}`}>
              <MailIcon /> {personalInfo.email} <ArrowIcon width={15} height={15} />
            </a>
            <a href={personalInfo.whatsapp} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> {personalInfo.phone} <ArrowIcon width={15} height={15} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <GithubIcon /> github.com/OscarF2834 <ArrowIcon width={15} height={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {personalInfo.name}. Todos los derechos reservados.</span>
          <span className="footer-note">Hecho con React, TypeScript y CSS.</span>
          <a className="to-top" href="#inicio" aria-label="Volver arriba">
            <ArrowUpIcon width={16} height={16} /> Volver arriba
          </a>
        </div>
      </div>
    </footer>
  )
}
