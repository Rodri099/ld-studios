import { useState, useEffect } from 'react'
import useWindowSize from '../hooks/useWindowSize'

const links = [
  { label: 'Inicio',         href: '#inicio' },
  { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
  { label: 'Beneficios',     href: '#beneficios' },
  { label: 'Únete',          href: '#unete' },
  { label: 'Contacto',       href: '#contacto' },
]

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isMobile }            = useWindowSize()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cierra el menú si cambia a desktop
  useEffect(() => {
    if (!isMobile) setOpen(false)
  }, [isMobile])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: isMobile ? '1rem 1.5rem' : '1.2rem 3rem',
        background: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.75)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(201,168,76,0.15)',
        transition: 'all 0.4s'
      }}>

        {/* Logo */}
        <a href="#inicio" style={{
          fontFamily: 'var(--font-display)', fontSize: '1.8rem',
          color: 'var(--gold)', textDecoration: 'none', letterSpacing: 2
        }}>
          LD <span style={{
            fontWeight: 300, fontSize: '1rem',
            letterSpacing: 4, color: 'var(--white)'
          }}>Studios</span>
        </a>

        {/* Links desktop */}
        {!isMobile && (
          <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} style={{
                  color: 'var(--white)', textDecoration: 'none',
                  fontSize: '0.72rem', letterSpacing: 2,
                  textTransform: 'uppercase', transition: 'color 0.3s'
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.target.style.color = 'var(--white)'}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Hamburger mobile */}
        {isMobile && (
          <button onClick={() => setOpen(!open)} style={{
            background: 'none', border: 'none',
            cursor: 'pointer', padding: 4,
            display: 'flex', flexDirection: 'column',
            gap: 5, zIndex: 101
          }}>
            {/* Animación hamburger → X */}
            <span style={{
              width: 24, height: 1, background: 'var(--gold)', display: 'block',
              transition: 'all 0.3s',
              transform: open ? 'rotate(45deg) translateY(8px)' : 'none'
            }} />
            <span style={{
              width: 24, height: 1, background: 'var(--gold)', display: 'block',
              transition: 'all 0.3s',
              opacity: open ? 0 : 1
            }} />
            <span style={{
              width: 24, height: 1, background: 'var(--gold)', display: 'block',
              transition: 'all 0.3s',
              transform: open ? 'rotate(-45deg) translateY(-8px)' : 'none'
            }} />
          </button>
        )}
      </nav>

      {/* Menú mobile overlay */}
      {isMobile && open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99,
          background: 'rgba(10,10,10,0.97)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: '2.5rem'
        }}>
          {links.map(l => (
            <a key={l.href} href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: 'var(--white)', textDecoration: 'none',
                fontSize: '1.5rem', letterSpacing: 3,
                fontFamily: 'var(--font-display)',
                transition: 'color 0.3s'
              }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = 'var(--white)'}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}