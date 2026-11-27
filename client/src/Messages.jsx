import ItemManager from './components/ItemManager.jsx'
import { contactApi } from './lib/api-crud.js'
import { formatDate } from './lib/format.js'

const contactFields = [
  { name: 'firstname', label: 'First Name', required: true },
  { name: 'lastname', label: 'Last Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Contact Number', type: 'tel' },
  { name: 'message', label: 'Message', type: 'textarea' },
]

const renderContact = (c) => (
  <>
    <h3 style={{ margin: '0 0 6px 0' }}>{c.firstname} {c.lastname}</h3>
    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
      {c.email}{c.phone ? ` | ${c.phone}` : ''}{c.created ? ` | ${formatDate(c.created)}` : ''}
    </p>
    {c.message && <p style={{ marginTop: '0.75rem', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{c.message}</p>}
  </>
)

export default function Messages() {
  return (
    <ItemManager
      title="Contact Messages"
      itemName="Message"
      api={contactApi}
      fields={contactFields}
      renderItem={renderContact}
      allowCreate={false}
      emptyText="No messages yet. Messages from the Contact page will show up here."
    />
  )
}
