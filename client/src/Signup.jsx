import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userApi } from './lib/api-crud.js'
import { input, formBox, primaryButton, errorText } from './lib/styles.js'

export default function Signup() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (values.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (values.password !== values.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    const data = await userApi.create({
      name: values.name,
      email: values.email,
      password: values.password,
    })
    setLoading(false)
    if (data.error) {
      setError(data.error)
      return
    }
    navigate('/signin', { state: { message: 'Account created! Please sign in.' } })
  }

  return (
    <div style={{ maxWidth: '420px', margin: '0 auto' }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} style={formBox}>
        <input type="text" name="name" placeholder="Name" value={values.name} onChange={handleChange} required style={input} />
        <input type="email" name="email" placeholder="Email" value={values.email} onChange={handleChange} required style={input} />
        <input type="password" name="password" placeholder="Password (at least 6 characters)" value={values.password} onChange={handleChange} required style={input} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={values.confirmPassword} onChange={handleChange} required style={input} />
        {error && <p style={errorText}>{error}</p>}
        <button type="submit" disabled={loading} style={primaryButton}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>
        <p style={{ margin: 0, color: 'var(--text)' }}>
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </form>
    </div>
  )
}
