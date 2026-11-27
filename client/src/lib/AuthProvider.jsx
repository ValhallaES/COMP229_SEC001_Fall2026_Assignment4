import { useState } from 'react'
import { AuthContext } from './auth-context.js'
import { signout } from './api-auth.js'

const loadSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem('jwt')) || null
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession)

  const login = (data) => {
    sessionStorage.setItem('jwt', JSON.stringify(data))
    setSession(data)
  }

  const logout = async () => {
    sessionStorage.removeItem('jwt')
    setSession(null)
    await signout()
  }

  const value = {
    user: session?.user || null,
    token: session?.token || null,
    isAdmin: session?.user?.role === 'admin',
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
