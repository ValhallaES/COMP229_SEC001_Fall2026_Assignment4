import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { signin } from './lib/api-auth.js'
import { useAuth } from './lib/auth-context.js'
import { input, formBox, primaryButton, errorText, successText } from './lib/styles.js'

export default function Signin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/'
  const message = location.state?.message

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const data = await signin(values)
    setLoading(false)
    if (data.error) {
      setError(data.error)
      return
    }
    login(data)
    navigate(from, { replace: true })
  }

  return (
    <div style={{ maxWidth: '420px', margin: '0 auto' }}>
      <h2>Sign In</h2>
      {message && <p style={{ ...successText, marginBottom: '1rem' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={formBox}>
        <input type="email" name="email" placeholder="Email" value={values.email} onChange={handleChange} required style={input} />
        <input type="password" name="password" placeholder="Password" value={values.password} onChange={handleChange} required style={input} />
        {error && <p style={errorText}>{error}</p>}
        <button type="submit" disabled={loading} style={primaryButton}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p style={{ margin: 0, color: 'var(--text)' }}>
          No account yet? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  )
}
