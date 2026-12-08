import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthContext } from './lib/auth-context.js'
import Home from './Home.jsx'

const renderHome = (user = null) =>
  render(
    <AuthContext.Provider value={{ user }}>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </AuthContext.Provider>,
  )

describe('Home page', () => {
  it('shows the welcome heading and the About Me link', () => {
    renderHome()
    expect(screen.getByRole('heading', { name: 'Welcome to My Personal Portfolio' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Learn More About Me' })).toHaveAttribute('href', '/about')
  })

  it('shows the name of the signed-in user', () => {
    renderHome({ name: 'Erlin Shao', role: 'user' })
    expect(screen.getByText('Erlin Shao')).toBeInTheDocument()
  })
})
