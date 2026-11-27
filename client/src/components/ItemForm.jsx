import { useState } from 'react'
import { input, formBox, primaryButton, greyButton, errorText } from '../lib/styles.js'

const toInputValue = (field, value) => {
  if (field.type === 'select' && !value) return field.options[0]
  if (value === undefined || value === null) return ''
  if (field.type === 'date') return String(value).slice(0, 10)
  return value
}

export default function ItemForm({ title, fields, initialValues = {}, onSubmit, onCancel, submitLabel = 'Save' }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, toInputValue(f, initialValues[f.name])]))
  )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    const data = {}
    fields.forEach((f) => {
      const value = values[f.name]
      data[f.name] = f.type === 'date' && value === '' ? null : value
    })
    const message = await onSubmit(data)
    setSaving(false)
    if (message) setError(message)
  }

  return (
    <form onSubmit={handleSubmit} style={formBox}>
      {title && <h3 style={{ margin: 0, color: 'var(--text-h)' }}>{title}</h3>}
      {fields.map((f) => (
        <label key={f.name} style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text)', fontWeight: 600, fontSize: '0.9rem' }}>
          {f.label}{f.required ? ' *' : ''}
          {f.type === 'textarea' ? (
            <textarea name={f.name} rows="4" value={values[f.name]} onChange={handleChange} required={f.required} placeholder={f.placeholder} style={input} />
          ) : f.type === 'select' ? (
            <select name={f.name} value={values[f.name]} onChange={handleChange} required={f.required} style={input}>
              {f.options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input type={f.type || 'text'} name={f.name} value={values[f.name]} onChange={handleChange} required={f.required} placeholder={f.placeholder} style={input} />
          )}
        </label>
      ))}
      {error && <p style={errorText}>{error}</p>}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="submit" disabled={saving} style={primaryButton}>
          {saving ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} style={greyButton}>Cancel</button>
        )}
      </div>
    </form>
  )
}
