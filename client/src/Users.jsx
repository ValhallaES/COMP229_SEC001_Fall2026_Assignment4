import ItemManager from './components/ItemManager.jsx'
import { userApi } from './lib/api-crud.js'
import { useAuth } from './lib/auth-context.js'
import { formatDate } from './lib/format.js'

const userFields = [
  { name: 'name', label: 'Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'role', label: 'Role', type: 'select', options: ['user', 'admin'] },
  { name: 'password', label: 'New Password (leave empty to keep the old one)', type: 'password' },
]

const roleBadge = (role) => ({
  display: 'inline-block',
  padding: '2px 10px',
  borderRadius: '12px',
  fontSize: '0.8rem',
  fontWeight: 'bold',
  color: '#fff',
  background: role === 'admin' ? 'var(--danger)' : 'var(--grey)',
})

const renderUser = (u) => (
  <>
    <h3 style={{ margin: '0 0 6px 0' }}>
      {u.name} <span style={roleBadge(u.role)}>{u.role || 'user'}</span>
    </h3>
    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
      {u.email}{u.created ? ` | joined ${formatDate(u.created)}` : ''}
    </p>
  </>
)

export default function Users() {
  const { user } = useAuth()
  return (
    <ItemManager
      title="Users"
      itemName="User"
      api={userApi}
      fields={userFields}
      renderItem={renderUser}
      allowCreate={false}
      canDelete={(u) => u._id !== user._id}
      emptyText="No users yet."
    />
  )
}
