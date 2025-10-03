import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import DemoPage from './pages/DemoPage'
import AdminPage from './pages/AdminPage'
import StatusPage from './pages/StatusPage'
import { AppShell } from './components/layout/AppShell'
import { LoadingSpinner } from './components/ui/LoadingSpinner'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/status" element={<StatusPage />} />
        <Route
          path="/dashboard/*"
          element={
            user ? (
              <AppShell>
                <Dashboard />
              </AppShell>
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/admin/*"
          element={
            user?.role === 'admin' ? (
              <AppShell>
                <AdminPage />
              </AppShell>
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />
      </Routes>
    </div>
  )
}

export default App