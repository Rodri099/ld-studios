import aboutImg from '../assets/about.png'
import useWindowSize from '../hooks/useWindowSize'

export default function About() {
  const { isMobile } = useWindowSize()

  return (
    <section id="sobre-nosotros" style={{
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

        {/* Imagen — oculta en móvil */}
        {!isMobile && (
          <div style={{ height: 700, borderRadius: 12, overflow: 'hidden' }}>
            <img
              src={aboutImg}
              alt="Quiénes somos"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
        )}

        {/* Texto */}
        <div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '2.5rem' : '3rem',
            color: 'var(--gold)', marginBottom: '1.5rem'
          }}>
            Quiénes<br />Somos
          </h2>
          <p style={{
            fontSize: '0.9rem', lineHeight: 1.9,
            color: 'rgba(245,240,232,0.75)', marginBottom: '2.5rem'
          }}>
            En LD Studios creemos en el poder de la independencia y la exclusividad.
            Nuestro compromiso es brindar seguridad, acompañamiento y un ambiente
            profesional para que cada modelo logre sus metas.
          </p>
          <a href="#unete" style={{
            display: 'inline-block', padding: '1rem 2.5rem',
            background: 'var(--gold)', color: 'var(--black)',
            fontFamily: 'var(--font-body)', fontSize: '0.7rem',
            fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase',
            textDecoration: 'none', borderRadius: 50, transition: 'all 0.3s'
          }}>
            Conoce Más
          </a>
        </div>
      </div>

      {/* MVV */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
        maxWidth: 1100, margin: '4rem auto 0',
        borderTop: '1px solid rgba(201,168,76,0.15)'
      }}>
        {[
          { title: 'Nuestra Misión',   text: 'Empoderar a nuestros talentos' },
          { title: 'Nuestra Visión',   text: 'Ser el estudio líder en el país' },
          { title: 'Nuestros Valores', text: 'Seguridad, discreción y apoyo constante' },
        ].map((item, i, arr) => (
          <div key={i} style={{
            padding: '2.5rem 2rem', textAlign: 'center',
            borderRight: !isMobile && i < arr.length - 1
              ? '1px solid rgba(201,168,76,0.15)' : 'none',
            borderBottom: isMobile && i < arr.length - 1
              ? '1px solid rgba(201,168,76,0.15)' : 'none'
          }}>
            <h4 style={{
              fontFamily: 'var(--font-display)', fontSize: '1.3rem',
              color: 'var(--gold)', marginBottom: '0.5rem'
            }}>
              {item.title}
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}