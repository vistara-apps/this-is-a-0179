import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useFeatureGate } from '../../contexts/FeatureGateContext'
import { Button } from '../ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Lock, Crown } from 'lucide-react'

export const PaidFeature = ({ 
  featureKey, 
  children, 
  fallback,
  showUpgradePrompt = true 
}) => {
  const { hasAccess } = useFeatureGate()
  const { upgradeSubscription } = useAuth()

  if (hasAccess(featureKey)) {
    return children
  }

  if (fallback) {
    return fallback
  }

  if (!showUpgradePrompt) {
    return null
  }

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 p-3 rounded-full bg-primary/10">
          <Crown className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-lg">Premium Feature</CardTitle>
        <CardDescription>
          This feature requires a paid subscription to access.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button 
          onClick={upgradeSubscription}
          variant="gradient"
          className="w-full"
        >
          <Crown className="mr-2 h-4 w-4" />
          Upgrade to Premium
        </Button>
      </CardContent>
    </Card>
  )
}

export const FreeTierBanner = ({ children }) => {
  const { user } = useAuth()
  
  if (user?.role === 'paid' || user?.subscription_status === 'active') {
    return null
  }

  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-full bg-primary/20">
          <Lock className="h-4 w-4 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-sm">Free Tier</h3>
          <p className="text-xs text-muted-foreground">
            You're currently on the free plan. Upgrade to unlock premium features.
          </p>
        </div>
        {children}
      </div>
    </div>
  )
}