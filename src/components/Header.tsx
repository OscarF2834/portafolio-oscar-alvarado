import { useEffect, useState } from 'react'
import { navItems, personalInfo } from '../data'
import { BrandLogo } from './BrandLogo'
import { CloseIcon, DownloadIcon, GithubIcon, MenuIcon } from './Icons'

export function Header() {
  const [active, setActive] = useState('#inicio')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const updateActive = () => {
      let current = '#inicio'
      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1))
        if (section && section.getBoundingClientRect().top <= 160) {
          current = item.href
        }
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#inicio"
          onClick={closeMenu}
          aria-label={`Ir al inicio — ${personalInfo.shortName}`}
        >
          <span className="brand-logo" aria-hidden="true">
            <BrandLogo />
          </span>
          <span className="brand-copy">
            <span className="brand-name">{personalInfo.shortName}</span>
            <span className="brand-meta">Frontend · Data</span>
          </span>
        </a>

        <nav
          id="main-nav"
          className={`main-nav${open ? ' is-open' : ''}`}
          aria-label="Navegación principal"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={active === item.href ? 'is-active' : undefined}
              aria-current={active === item.href ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-cv" href="#cv" onClick={closeMenu}>
            <DownloadIcon width={15} height={15} /> CV
          </a>
        </nav>

        <div className="header-actions">
          <a
            className="icon-button desktop-only"
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir GitHub de ${personalInfo.shortName}`}
          >
            <GithubIcon />
          </a>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
