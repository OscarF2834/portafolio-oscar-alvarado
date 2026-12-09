import { useEffect, useRef } from 'react'
import { CVSection } from './components/CVSection'
import { Diplomas } from './components/Diplomas'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Profile } from './components/Profile'
import { Projects } from './components/Projects'
import { Technologies } from './components/Technologies'

function App() {
  const glowRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const value = scrollable > 0 ? window.scrollY / scrollable : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${value})`
      }
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let frame = 0
    const moveGlow = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const glow = glowRef.current
        if (!glow) return
        glow.style.setProperty('--cursor-x', `${event.clientX}px`)
        glow.style.setProperty('--cursor-y', `${event.clientY}px`)
        glow.classList.add('is-active')
      })
    }
    const hideGlow = () => glowRef.current?.classList.remove('is-active')

    window.addEventListener('pointermove', moveGlow, { passive: true })
    document.addEventListener('pointerleave', hideGlow)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', moveGlow)
      document.removeEventListener('pointerleave', hideGlow)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" ref={progressRef} />
      <div className="cyber-grid" aria-hidden="true" />
      <div className="ambient-aurora" aria-hidden="true" />
      <div className="starfield" aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="hud-frame" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Profile />
        <Projects />
        <Technologies />
        <Diplomas />
        <CVSection />
      </main>
      <Footer />
    </>
  )
}

export default App
