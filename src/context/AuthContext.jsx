import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false)
      return undefined
    }

    let subscription
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
      .finally(() => setLoading(false))

    const result = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    subscription = result.data.subscription

    return () => subscription?.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session?.user || !isSupabaseConfigured) {
      setProfile(null)
      return
    }

    supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle()
      .then(({ data }) => setProfile(data))
  }, [session])

  async function login(email, password) {
    if (!isSupabaseConfigured) throw new Error('Supabase is not configured yet.')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  }

  async function register(fullName, email, password) {
    if (!isSupabaseConfigured) throw new Error('Supabase is not configured yet.')
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) throw error
    return data
  }

  async function logout() {
    if (!isSupabaseConfigured) return
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async function refreshProfile() {
    if (!session?.user || !isSupabaseConfigured) return null
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .maybeSingle()
    if (error) throw error
    setProfile(data)
    return data
  }

  async function updateProfile({ fullName, phone }) {
    if (!session?.user || !isSupabaseConfigured) throw new Error('You must be signed in.')
    const { data, error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, phone })
      .eq('id', session.user.id)
      .select('*')
      .maybeSingle()
    if (error) throw error
    setProfile(data)
    return data
  }

  const value = useMemo(() => ({
    session,
    user: session?.user ?? null,
    profile,
    isAdmin: profile?.role === 'admin',
    loading,
    isSupabaseConfigured,
    login,
    register,
    logout,
    refreshProfile,
    updateProfile,
  }), [session, profile, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
