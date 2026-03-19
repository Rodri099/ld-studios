import joinImg from '../assets/join.png'
import useWindowSize from '../hooks/useWindowSize'

const joinFeatures = [
  {
    title: 'Ingreso Potencial',
    desc: 'Incrementa tus ingresos con nuestro sistema',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    )
  },
  {
    title: 'Apoyo Dedicado',
    desc: 'Asistencia y orientación constante',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    )
  },
  {
    title: 'Comunidad',
    desc: 'Interacción y apoyo entre colegas',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  },
]

export default function Join() {
  const { isMobile } = useWindowSize()

  return (
    <section id="unete" style={{
      background: 'var(--black-soft)',
      padding: isMobile ? '4rem 1.5rem' : '6rem 3rem'
    }}>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: isMobile ? '2.5rem' : '5rem',
        alignItems: 'center',
        maxWidth: 1100,
        margin: '0 auto'
      }}>

        {/* Contenido izquierda */}
        <div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '2.5rem' : '3rem',
            color: 'var(--gold)',
            marginBottom: '1rem'
          }}>
            Únete
          </h2>

          <p style={{
            fontSize: '0.85rem',
            color: 'var(--gray)',
            marginBottom: '2.5rem',
            lineHeight: 1.8
          }}>
            Conviértete en modelo de webcam en una comunidad dinámica y profesional.
          </p>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}>
            {joinFeatures.map((f, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'center'
              }}>
                <div style={{
                  flexShrink: 0,
                  width: 40,
                  height: 40,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(201,168,76,0.3)',
                  borderRadius: 8
                }}>
                  {f.icon}
                </div>
                <div>
                  <h5 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    color: 'var(--gold)'
                  }}>
                    {f.title}
                  </h5>
                  <p style={{ fontSize: '0.78rem', color: 'var(--gray)' }}>
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a href="#contacto" style={{
            display: 'inline-block',
            padding: '1rem 2.5rem',
            background: 'var(--gold)',
            color: 'var(--black)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: 3,
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: 50,
            transition: 'all 0.3s'
          }}>
            Únete Ahora
          </a>
        </div>

        {/* Imagen — oculta en móvil */}
        {!isMobile && (
          <div style={{
            height: 520,
            borderRadius: 12,
            overflow: 'hidden'
          }}>
            <img
              src={joinImg}
              alt="Únete a LD Studios"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top'
              }}
            />
          </div>
        )}

      </div>

      {/* CTA Banner */}
      <div style={{
        textAlign: 'center',
        marginTop: '5rem',
        padding: isMobile ? '3rem 1rem' : '4rem 3rem',
        borderTop: '1px solid rgba(201,168,76,0.1)'
      }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          color: 'var(--gold)',
          marginBottom: '2rem'
        }}>
          Tu oportunidad empieza hoy
        </h2>
        <a href="#contacto" style={{
          display: 'inline-block',
          padding: '1rem 2.5rem',
          background: 'var(--gold)',
          color: 'var(--black)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: 3,
          textTransform: 'uppercase',
          textDecoration: 'none',
          borderRadius: 50
        }}>
          Quiero Ser Parte
        </a>
      </div>

    </section>
  )
}