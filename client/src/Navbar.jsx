import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './lib/auth-context.js'

const linkStyle = { color: 'white', textDecoration: 'none' }

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  const handleSignout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', padding: '1rem 2rem', background: 'var(--nav-bg)', color: '#fff', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ width: '40px', height: '40px', background: 'var(--accent)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
          ES
        </div>
      </div>
      <div style={{ display: 'flex', gap: '1.1rem', alignItems: 'center', flexWrap: 'wrap', fontSize: '0.95rem' }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About Me</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/education" style={linkStyle}>Education</Link>
        <Link to="/services" style={linkStyle}>Services</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        {user && <Link to="/messages" style={linkStyle}>Messages</Link>}
        {isAdmin && <Link to="/users" style={linkStyle}>Users</Link>}

        {!user ? (
          <>
            <Link to="/signin" style={linkStyle}>Sign In</Link>
            <Link to="/signup" style={{ ...linkStyle, background: 'var(--accent)', padding: '6px 14px', borderRadius: '4px' }}>Sign Up</Link>
          </>
        ) : (
          <>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Hi, {user.name}{' '}
              <span style={{ background: isAdmin ? 'var(--danger)' : 'var(--grey)', color: '#fff', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                {isAdmin ? 'admin' : 'user'}
              </span>
            </span>
            <button onClick={handleSignout} style={{ background: 'transparent', color: '#fff', border: '1px solid var(--text-muted)', borderRadius: '4px', padding: '6px 14px', cursor: 'pointer' }}>
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  )
}
