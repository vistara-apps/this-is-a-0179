import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const FeatureGateContext = createContext({})

export const useFeatureGate = () => {
  const context = useContext(FeatureGateContext)
  if (!context) {
    throw new Error('useFeatureGate must be used within a FeatureGateProvider')
  }
  return context
}

// Default feature gates configuration
const defaultFeatureGates = [
  {
    id: '1',
    feature_key: 'bulk_export',
    tier_required: 'paid',
    enabled: true,
    description: 'Export leads to CSV',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    feature_key: 'api_access',
    tier_required: 'paid',
    enabled: true,
    description: 'Access to REST API',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    feature_key: 'advanced_filters',
    tier_required: 'paid',
    enabled: true,
    description: 'Advanced lead filtering',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    feature_key: 'email_templates',
    tier_required: 'free',
    enabled: true,
    description: 'Basic email templates',
    created_at: new Date().toISOString()
  }
]

export const FeatureGateProvider = ({ children }) => {
  const [featureGates, setFeatureGates] = useState(defaultFeatureGates)
  const { user } = useAuth()

  const hasAccess = (featureKey) => {
    const gate = featureGates.find(g => g.feature_key === featureKey)
    if (!gate || !gate.enabled) return false
    
    if (gate.tier_required === 'free') return true
    if (gate.tier_required === 'paid') {
      return user?.role === 'paid' || user?.role === 'admin' || user?.subscription_status === 'active'
    }
    
    return false
  }

  const updateFeatureGate = (featureKey, updates) => {
    setFeatureGates(prev => 
      prev.map(gate => 
        gate.feature_key === featureKey 
          ? { ...gate, ...updates }
          : gate
      )
    )
  }

  const value = {
    featureGates,
    hasAccess,
    updateFeatureGate,
  }

  return (
    <FeatureGateContext.Provider value={value}>
      {children}
    </FeatureGateContext.Provider>
  )
}