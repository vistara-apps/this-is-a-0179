import React, { createContext, useContext, useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if running in demo mode or with real Supabase
    if (supabaseUrl === 'https://demo.supabase.co') {
      // Demo mode - create mock user
      const demoUser = {
        id: 'demo-user',
        email: 'demo@shipstack.dev',
        name: 'Demo User',
        role: 'free',
        subscription_status: null
      }
      setUser(demoUser)
      setLoading(false)
      return
    }

    // Real Supabase integration
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id)
      } else {
        setLoading(false)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await fetchUserProfile(session.user.id)
        } else {
          setUser(null)
          setLoading(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) throw error

      setUser(data)
    } catch (error) {
      console.error('Error fetching user profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email, password) => {
    if (supabaseUrl === 'https://demo.supabase.co') {
      // Demo mode - simulate login
      const demoUser = {
        id: 'demo-user',
        email: email,
        name: email.split('@')[0],
        role: 'free',
        subscription_status: null
      }
      setUser(demoUser)
      return { data: { user: demoUser }, error: null }
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }

  const signUp = async (email, password, name) => {
    if (supabaseUrl === 'https://demo.supabase.co') {
      // Demo mode - simulate signup
      const demoUser = {
        id: 'demo-user-' + Date.now(),
        email: email,
        name: name || email.split('@')[0],
        role: 'free',
        subscription_status: null
      }
      setUser(demoUser)
      return { data: { user: demoUser }, error: null }
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name }
      }
    })

    if (data.user && !error) {
      // Create user profile
      await supabase
        .from('users')
        .insert([{
          id: data.user.id,
          email: data.user.email,
          name: name,
          role: 'free',
          subscription_status: null
        }])
    }

    return { data, error }
  }

  const signOut = async () => {
    if (supabaseUrl === 'https://demo.supabase.co') {
      setUser(null)
      return { error: null }
    }

    const { error } = await supabase.auth.signOut()
    return { error }
  }

  const upgradeSubscription = async () => {
    // In demo mode, simulate upgrade
    if (supabaseUrl === 'https://demo.supabase.co') {
      setUser(prev => ({
        ...prev,
        role: 'paid',
        subscription_status: 'active'
      }))
      return
    }

    // Real Stripe integration would go here
    console.log('Stripe integration not configured')
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    upgradeSubscription,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}