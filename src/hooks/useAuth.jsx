import { createContext, useContext, useState } from 'react'
import { ME } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [showAuthModal, setShowAuthModal] = useState(false)

  const login = () => {
    setUser(ME)
    setShowAuthModal(false)
  }

  const logout = () => {
    setUser(null)
  }

  const requireAuth = (callback) => {
    if (user) {
      if (callback) callback()
    } else {
      setShowAuthModal(true)
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, requireAuth, showAuthModal, setShowAuthModal }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
