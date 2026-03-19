import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

import hero1 from '../assets/hero1.png'
import hero2 from '../assets/hero2.png'
import hero3 from '../assets/hero3.png'

import useWindowSize from '../hooks/useWindowSize'

const slides = [hero1, hero2, hero3]

export default function Hero() {
  const { isMobile } = useWindowSize()

  return (
    <section id="inicio" style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      alignItems: 'center',
      padding: isMobile ? '6rem 1.5rem 3rem' : '0 3rem',
      paddingTop: isMobile ? '6rem' : 80,
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* Fondo decorativo */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)'
      }} />

      {/* Texto izquierda */}
      <div style={{ zIndex: 2 }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: isMobile ? '4rem' : 'clamp(4rem, 8vw, 7rem)',
          fontWeight: 700,
          color: 'var(--gold)',
          lineHeight: 0.9,
          marginBottom: '1.5rem'
        }}>
          LD<br />Studios
        </h1>

        <p style={{
          fontSize: '1rem',
          fontWeight: 300,
          letterSpacing: 1,
          color: 'rgba(245,240,232,0.8)',
          marginBottom: '2.5rem',
          maxWidth: 360,
          lineHeight: 1.8
        }}>
          Brillamos contigo en cada transmisión
        </p>

        <a href="#unete" style={{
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
        }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--gold-light)'
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(201,168,76,0.4)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--gold)'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}>
          Únete Ahora
        </a>
      </div>

      {/* Carrusel — solo en desktop */}
      {!isMobile && (
        <div style={{
          height: '80vh',
          borderRadius: 20,
          overflow: 'hidden'
        }}>
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            style={{ height: '100%', width: '100%' }}
          >
            {slides.map((img, i) => (
              <SwiperSlide key={i}>
                <img
                  src={img}
                  alt={`LD Studios slide ${i + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top'
                  }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* En móvil — imagen estática de fondo */}
      {isMobile && (
        <div style={{
          height: 300,
          borderRadius: 12,
          overflow: 'hidden',
          marginTop: '2rem'
        }}>
          <img
            src={hero1}
            alt="LD Studios"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top'
            }}
          />
        </div>
      )}

    </section>
  )
}