const features = [
  {
    label: 'Libertad Financiera',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22"
        stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    )
  },
  {
    label: 'Horarios Flexibles',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22"
        stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    )
  },
  {
    label: 'Seguridad y Exclusividad',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22"
        stroke="var(--gold)" fill="none" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    )
  },
]

export default function Features() {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
      borderTop: '1px solid rgba(201,168,76,0.15)',
      borderBottom: '1px solid rgba(201,168,76,0.15)'
    }}>
      {features.map((f, i) => (
        <div key={i} style={{
          padding: '3rem 2rem', textAlign: 'center',
          borderRight: i < features.length - 1 ? '1px solid rgba(201,168,76,0.15)' : 'none',
          transition: 'background 0.3s', cursor: 'default'
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.04)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>

          {/* Ícono circular */}
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            border: '1px solid var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.2rem'
          }}>
            {f.icon}
          </div>

          <h3 style={{ fontSize: '0.85rem', fontWeight: 400,
            letterSpacing: 1, color: 'var(--white)' }}>
            {f.label}
          </h3>

        </div>
      ))}
    </div>
  )
}