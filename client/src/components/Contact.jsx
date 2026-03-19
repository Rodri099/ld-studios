import { useState } from 'react'
import axios from 'axios'

const inputStyle = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(201,168,76,0.15)',
  borderRadius: 6, padding: '1rem 1.2rem',
  color: 'var(--white)', fontFamily: 'var(--font-body)',
  fontSize: '0.85rem', outline: 'none', width: '100%'
}

export default function Contact() {
  // Estado del formulario
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'

  // Actualiza el campo que el usuario está escribiendo
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    //         ↑ spread: copia todo el objeto y solo cambia el campo tocado
  }

  // Envía el formulario al backend
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      await axios.post('http://localhost:5000/api/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' }) // limpia el form
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <section id="contacto" style={{ padding: '6rem 3rem', background: 'var(--black-soft)' }}>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--gold)' }}>
          Contacto
        </h2>
        <p style={{ color: 'var(--gray)', fontSize: '0.85rem', marginTop: 8 }}>
          ¿Tienes alguna pregunta? Contáctanos.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{
        maxWidth: 600, margin: '0 auto',
        display: 'flex', flexDirection: 'column', gap: '1rem'
      }}>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Tu nombre"
          required
          style={inputStyle}
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Tu correo electrónico"
          required
          style={inputStyle}
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tu mensaje..."
          rows={5}
          style={{ ...inputStyle, resize: 'none' }}
        />

        {/* Botón con estados visuales */}
        <button type="submit" disabled={status === 'loading'}
          style={{
            padding: '1rem 2.5rem', alignSelf: 'center',
            background: status === 'success' ? '#2a7a30' : 'var(--gold)',
            color: status === 'success' ? '#fff' : 'var(--black)',
            border: 'none', borderRadius: 50, cursor: 'pointer',
            fontSize: '0.7rem', fontWeight: 600, letterSpacing: 3,
            textTransform: 'uppercase', transition: 'all 0.3s'
          }}>
          {status === 'loading' ? 'Enviando...' :
           status === 'success' ? '¡Mensaje Enviado! ✓' :
           status === 'error'   ? 'Error, intenta de nuevo' :
           'Enviar Mensaje'}
        </button>

      </form>
    </section>
  )
}