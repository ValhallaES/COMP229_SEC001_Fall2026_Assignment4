import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { AuthContext } from './lib/auth-context.js'
import { signin } from './lib/api-auth.js'
import Signin from './Signin.jsx'

vi.mock('./lib/api-auth.js', () => ({ signin: vi.fn() }))

const renderSignin = (login = vi.fn()) =>
  render(
    <AuthContext.Provider value={{ login }}>
      <MemoryRouter>
        <Signin />
      </MemoryRouter>
    </AuthContext.Provider>,
  )

describe('Sign In page', () => {
  it('renders the email and password fields and the Sign In button', () => {
    renderSignin()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument()
  })

  it('shows the error message when sign in fails', async () => {
    signin.mockResolvedValue({ error: "Email and password don't match." })
    const login = vi.fn()
    renderSignin(login)
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'wrongpass' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    expect(await screen.findByText("Email and password don't match.")).toBeInTheDocument()
    expect(login).not.toHaveBeenCalled()
  })
})
