import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

const UserContext = createContext(undefined)

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function updateGreeting(greeting) {
  const { error } = await supabase.auth.updateUser({ data: { greeting } })
  if (error) throw error
}

export function getGreeting(user) {
  const greeting = user?.user_metadata?.greeting
  return typeof greeting === 'string' ? greeting : ''
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    let active = true
    let receivedAuthEvent = false

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      receivedAuthEvent = true
      setUser(session?.user ?? null)
    })

    supabase.auth.getSession().then(({ data }) => {
      if (active && !receivedAuthEvent) setUser(data.session?.user ?? null)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}
