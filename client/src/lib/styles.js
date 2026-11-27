export const input = {
  padding: '10px',
  borderRadius: '4px',
  border: '1px solid var(--border)',
  fontSize: '1rem',
  fontFamily: 'inherit',
  color: 'var(--text-h)',
  background: 'var(--surface-2)',
}

const button = {
  padding: '10px 16px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '0.95rem',
  color: '#fff',
}
export const primaryButton = { ...button, background: 'var(--accent)' }
export const successButton = { ...button, background: 'var(--success)' }
export const dangerButton = { ...button, background: 'var(--danger)' }
export const greyButton = { ...button, background: 'var(--grey)' }
export const smallButton = { padding: '6px 12px', fontSize: '0.85rem' }

export const card = {
  background: 'var(--surface)',
  color: 'var(--text)',
  border: '1px solid var(--border)',
  padding: '1.5rem',
  borderRadius: '8px',
  textAlign: 'left',
}

export const formBox = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  padding: '2rem',
  borderRadius: '8px',
  textAlign: 'left',
}

export const errorText = { color: 'var(--danger)', fontWeight: 'bold', margin: 0 }
export const successText = { color: 'var(--success)', fontWeight: 'bold', margin: 0 }
