import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { contactApi } from './lib/api-crud.js'
import { input, primaryButton, errorText } from './lib/styles.js'

const emptyForm = { firstname: '', lastname: '', phone: '', email: '', message: '' }

export default function Contact() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(emptyForm)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)
    const data = await contactApi.create(formData)
    setSending(false)
    if (data.error) {
      setError(data.error)
      return
    }
    setFormData(emptyForm)
    navigate('/', { state: { message: 'Thank you for your message! It has been saved.' } })
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface)', border: '1px solid var(--border)', padding: '2rem', borderRadius: '8px' }}>
        <input type="text" name="firstname" placeholder="First Name" required value={formData.firstname} onChange={handleChange} style={input} />
        <input type="text" name="lastname" placeholder="Last Name" required value={formData.lastname} onChange={handleChange} style={input} />
        <input type="tel" name="phone" placeholder="Contact Number" value={formData.phone} onChange={handleChange} style={input} />
        <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleChange} style={input} />
        <textarea name="message" placeholder="Your Message" rows="5" required value={formData.message} onChange={handleChange} style={input}></textarea>
        {error && <p style={errorText}>{error}</p>}
        <button type="submit" disabled={sending} style={primaryButton}>
          {sending ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}
