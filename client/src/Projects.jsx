import ItemManager from './components/ItemManager.jsx'
import { projectApi } from './lib/api-crud.js'
import { formatDate } from './lib/format.js'

const projectFields = [
  { name: 'title', label: 'Project Title', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'completion', label: 'Completion Date', type: 'date' },
  { name: 'firstname', label: 'First Name' },
  { name: 'lastname', label: 'Last Name' },
  { name: 'email', label: 'Email', type: 'email' },
]

const renderProject = (p) => (
  <>
    <h3 style={{ marginTop: 0 }}>{p.title}</h3>
    {p.description && <p style={{ fontSize: '0.95rem', color: 'var(--text)', lineHeight: 1.5 }}>{p.description}</p>}
    {p.completion && <p style={{ color: 'var(--link)', fontWeight: 'bold', marginTop: '0.75rem' }}>Completed: {formatDate(p.completion)}</p>}
    {(p.firstname || p.lastname) && (
      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
        By {p.firstname} {p.lastname}{p.email ? ` (${p.email})` : ''}
      </p>
    )}
  </>
)

export default function Projects() {
  return (
    <ItemManager
      title="My Projects"
      itemName="Project"
      api={projectApi}
      fields={projectFields}
      renderItem={renderProject}
      layout="grid"
      emptyText="No projects yet."
    />
  )
}
