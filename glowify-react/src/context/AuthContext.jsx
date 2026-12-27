import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api, getToken, setToken } from '../api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // Page refresh par purana token check karo
  useEffect(() => {
    if (!getToken()) return
    api.me().then((r) => setUser(r.user)).catch(() => setToken(null))
  }, [])

  const finish = ({ token, user }) => {
    setToken(token)
    setUser(user)
    return user
  }

  const value = useMemo(() => ({
    user,
    login: async (email, password) => finish(await api.login({ email, password })),
    register: async (name, email, password) => finish(await api.register({ name, email, password })),
    logout: () => { setToken(null); setUser(null) },
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
