import { Link, useLocation } from 'react-router-dom';
import { useAuth } from './lib/auth-context.js';

export default function Home() {
  const location = useLocation();
  const { user } = useAuth();
  const message = location.state?.message;

  return (
    <div style={{ textAlign: 'center', marginTop: '10vh' }}>
      {message && (
        <p style={{ display: 'inline-block', background: 'var(--success-soft)', color: 'var(--success)', padding: '10px 20px', borderRadius: '5px', marginBottom: '20px' }}>
          {message}
        </p>
      )}
      <h1>Welcome to My Personal Portfolio</h1>
      {user && <p style={{ marginBottom: '10px' }}>You are signed in as <strong>{user.name}</strong>.</p>}
      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', margin: '20px 0', fontSize: '1.1rem' }}>
        Mission Statement: To build efficient, user-centric software solutions by combining full-stack development skills with modern AI system design.
      </p>
      <Link to="/about" style={{ display: 'inline-block', padding: '10px 20px', fontSize: '1rem', cursor: 'pointer', background: 'var(--accent)', color: '#fff', borderRadius: '5px', textDecoration: 'none' }}>
        Learn More About Me
      </Link>
      <p style={{ marginTop: '30px', color: 'var(--text-muted)' }}>
        Final Release – deployed on Render with automatic updates from GitHub.
      </p>
    </div>
  );
}
