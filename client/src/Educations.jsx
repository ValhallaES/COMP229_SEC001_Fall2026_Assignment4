import ItemManager from './components/ItemManager.jsx'
import { qualificationApi } from './lib/api-crud.js'
import { formatDate } from './lib/format.js'

const qualificationFields = [
  { name: 'title', label: 'Qualification / Program', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'completion', label: 'Completion Date', type: 'date' },
  { name: 'firstname', label: 'First Name' },
  { name: 'lastname', label: 'Last Name' },
  { name: 'email', label: 'Email', type: 'email' },
]

const renderQualification = (q) => (
  <div style={{ borderLeft: '5px solid var(--accent)', paddingLeft: '1rem' }}>
    <h3 style={{ margin: '0 0 10px 0' }}>{q.title}</h3>
    {q.description && <p style={{ lineHeight: 1.6 }}>{q.description}</p>}
    {q.completion && <p style={{ marginTop: '0.5rem' }}><strong>Completion:</strong> {formatDate(q.completion)}</p>}
    {(q.firstname || q.lastname) && (
      <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        {q.firstname} {q.lastname}{q.email ? ` (${q.email})` : ''}
      </p>
    )}
  </div>
)

export default function Education() {
  return (
    <ItemManager
      title="Education & Qualifications"
      itemName="Qualification"
      api={qualificationApi}
      fields={qualificationFields}
      renderItem={renderQualification}
      emptyText="No qualifications yet."
    />
  )
}
