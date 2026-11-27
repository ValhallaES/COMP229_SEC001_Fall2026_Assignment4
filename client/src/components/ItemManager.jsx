import { useEffect, useState } from 'react'
import { useAuth } from '../lib/auth-context.js'
import ItemForm from './ItemForm.jsx'
import {
  card, primaryButton, successButton, dangerButton, greyButton, smallButton, errorText, successText,
} from '../lib/styles.js'

export default function ItemManager({
  title,
  itemName,
  api,
  fields,
  renderItem,
  allowCreate = true,
  canDelete = () => true,
  layout = 'list',
  emptyText = 'Nothing here yet.',
}) {
  const { token, isAdmin } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState(null)
  const [confirmId, setConfirmId] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false
    api.list(token).then((data) => {
      if (ignore) return
      if (Array.isArray(data)) {
        setItems(data)
        setError('')
      } else {
        setError(data.error || 'Could not load the data')
      }
      setLoading(false)
    })
    return () => {
      ignore = true
    }
  }, [api, token, reloadKey])

  const reload = () => setReloadKey((key) => key + 1)

  const handleSave = async (data) => {
    const isNew = editing === 'new'
    const result = isNew ? await api.create(data, token) : await api.update(editing._id, data, token)
    if (result.error) return result.error
    setEditing(null)
    setNotice(`${itemName} ${isNew ? 'added' : 'updated'} successfully.`)
    reload()
  }

  const handleDelete = async (id) => {
    setConfirmId(null)
    const result = await api.remove(id, token)
    if (result.error) {
      setError(result.error)
      return
    }
    setNotice(`${itemName} deleted.`)
    reload()
  }

  const startEdit = (item) => {
    setNotice('')
    setConfirmId(null)
    setEditing(item)
  }

  const listStyle =
    layout === 'grid'
      ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }
      : { display: 'flex', flexDirection: 'column', gap: '1rem' }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h2>{title}</h2>

      {isAdmin && (
        <p style={{ display: 'inline-block', background: 'var(--warning-bg)', color: 'var(--warning-text)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Admin mode: you can {allowCreate ? 'add, edit and delete' : 'edit and delete'}.
        </p>
      )}
      {notice && <p style={{ ...successText, margin: '0.5rem 0' }}>{notice}</p>}
      {error && <p style={{ ...errorText, margin: '0.5rem 0' }}>{error}</p>}

      {isAdmin && allowCreate && editing === null && (
        <div style={{ margin: '1rem 0' }}>
          <button onClick={() => { setNotice(''); setEditing('new') }} style={successButton}>
            + Add {itemName}
          </button>
        </div>
      )}

      {editing === 'new' && (
        <div style={{ margin: '1rem 0' }}>
          <ItemForm
            title={`New ${itemName}`}
            fields={fields}
            onSubmit={handleSave}
            onCancel={() => setEditing(null)}
            submitLabel={`Add ${itemName}`}
          />
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p>{emptyText}</p>
      ) : (
        <div style={listStyle}>
          {items.map((item) => (
            <div key={item._id} style={{ ...card, boxShadow: 'var(--shadow)' }}>
              {editing && editing._id === item._id ? (
                <ItemForm
                  title={`Edit ${itemName}`}
                  fields={fields}
                  initialValues={item}
                  onSubmit={handleSave}
                  onCancel={() => setEditing(null)}
                  submitLabel="Save Changes"
                />
              ) : (
                <>
                  {renderItem(item)}
                  {isAdmin && (
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                      {confirmId === item._id ? (
                        <>
                          <span style={{ alignSelf: 'center', fontWeight: 'bold' }}>Delete this {itemName.toLowerCase()}?</span>
                          <button onClick={() => handleDelete(item._id)} style={{ ...dangerButton, ...smallButton }}>Yes, delete</button>
                          <button onClick={() => setConfirmId(null)} style={{ ...greyButton, ...smallButton }}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(item)} style={{ ...primaryButton, ...smallButton }}>Edit</button>
                          {canDelete(item) && (
                            <button onClick={() => setConfirmId(item._id)} style={{ ...dangerButton, ...smallButton }}>Delete</button>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
