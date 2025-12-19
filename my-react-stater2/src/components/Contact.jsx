import React from 'react'

const Contact = () => {
  return (
    <div className="page">
      <h1>Contact</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>Fill out the form and we'll get back to you shortly.</p>

      <form style={{ maxWidth: '560px', display: 'grid', gap: '.6rem' }}>
        <input placeholder="Your name" style={{ padding: '.6rem', borderRadius: '8px', border: '1px solid rgba(16,24,40,0.06)' }} />
        <input placeholder="Email" style={{ padding: '.6rem', borderRadius: '8px', border: '1px solid rgba(16,24,40,0.06)' }} />
        <textarea placeholder="Message" rows={6} style={{ padding: '.6rem', borderRadius: '8px', border: '1px solid rgba(16,24,40,0.06)' }} />
        <button type="button" className="btn btn-primary" style={{ width: 'max-content' }}>Send message</button>
      </form>
    </div>
  )
}

export default Contact