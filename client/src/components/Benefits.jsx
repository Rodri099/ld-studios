const benefits = [
  {
    title: 'Ambiente Profesional',
    desc:  'Espacio dedicado y privado para que desarrolles tu trabajo con total comodidad.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    )
  },
  {
    title: 'Acompañamiento',
    desc:  'Estamos a tu lado en cada paso del proceso, guiándote hacia el éxito.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  },
  {
    title: 'Honorarios Competitivos',
    desc:  'Genera ingresos con tu talento de forma justa y transparente.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    )
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" style={{ background: 'var(--black)', padding: '6rem 3rem' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--gold)' }}>
          Beneficios
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--gray)', marginTop: 8 }}>
          Descubre lo que ofrecemos y cómo podemos apoyarte
        </p>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem', maxWidth: 1100, margin: '0 auto'
      }}>
        {benefits.map((b, i) => (
          <div key={i} style={{
            padding: '2rem', border: '1px solid rgba(201,168,76,0.1)',
            borderRadius: 8, transition: 'all 0.3s', cursor: 'default'
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'
              e.currentTarget.style.background = 'rgba(201,168,76,0.04)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.1)'
              e.currentTarget.style.background = 'transparent'
            }}>

            <div style={{
              width: 48, height: 48,
              border: '1px solid rgba(201,168,76,0.4)',
              borderRadius: 8, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              {b.icon}
            </div>

            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem',
              color: 'var(--gold)', marginBottom: '0.5rem' }}>
              {b.title}
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--gray)', lineHeight: 1.7 }}>
              {b.desc}
            </p>

          </div>
        ))}
      </div>

      {/* Testimonial */}
      <div style={{
        maxWidth: 700, margin: '5rem auto 0',
        textAlign: 'center',
        borderTop: '1px solid rgba(201,168,76,0.1)',
        paddingTop: '4rem'
      }}>
        <blockquote style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
          color: 'rgba(245,240,232,0.8)',
          fontStyle: 'italic', lineHeight: 1.6,
          marginBottom: '1.5rem'
        }}>
          "Desde que me uní, he experimentado una libertad espectacular.
          La flexibilidad para organizar mis horas es increíble."
        </blockquote>
        <cite style={{ fontSize: '0.75rem', color: 'var(--gold)',
          letterSpacing: 3, textTransform: 'uppercase', fontStyle: 'normal' }}>
          — Ana, Modelo
        </cite>
      </div>

    </section>
  )
}