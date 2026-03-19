export default function Footer() {
  return (
    <footer style={{
      background: 'var(--black)',
      padding: '2rem 3rem',
      textAlign: 'center',
      borderTop: '1px solid rgba(201,168,76,0.1)'
    }}>
      <p style={{ fontSize: '0.75rem', color: 'var(--gray)', letterSpacing: 1 }}>
        © 2025 <span style={{ color: 'var(--gold)' }}>LD Studios</span>. Todos los derechos reservados.
      </p>
    </footer>
  )
}