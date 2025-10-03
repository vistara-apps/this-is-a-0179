import React, { useState } from 'react'
import { useFeatureGate } from '../contexts/FeatureGateContext'
import { useToast } from '../contexts/ToastContext'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Switch } from '../components/ui/Switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/Select'
import { Shield, Save, RefreshCw } from 'lucide-react'

export default function AdminPage() {
  const { featureGates, updateFeatureGate } = useFeatureGate()
  const { toast } = useToast()
  const [changes, setChanges] = useState({})

  const handleToggleEnabled = (featureKey, enabled) => {
    setChanges(prev => ({
      ...prev,
      [featureKey]: { ...prev[featureKey], enabled }
    }))
  }

  const handleChangeTier = (featureKey, tier_required) => {
    setChanges(prev => ({
      ...prev,
      [featureKey]: { ...prev[featureKey], tier_required }
    }))
  }

  const saveChanges = () => {
    Object.entries(changes).forEach(([featureKey, updates]) => {
      updateFeatureGate(featureKey, updates)
    })
    setChanges({})
    toast.success('Feature gate settings updated successfully!')
  }

  const hasChanges = Object.keys(changes).length > 0

  const getEffectiveValue = (gate, field) => {
    return changes[gate.feature_key]?.[field] ?? gate[field]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            Feature Gates
          </h1>
          <p className="text-muted-foreground">
            Configure feature access and pricing tiers without code changes
          </p>
        </div>
        
        <div className="flex gap-3">
          {hasChanges && (
            <Button onClick={() => setChanges({})} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset Changes
            </Button>
          )}
          <Button 
            onClick={saveChanges} 
            disabled={!hasChanges}
            variant={hasChanges ? "gradient" : "outline"}
          >
            <Save className="mr-2 h-4 w-4" />
            Save Changes
            {hasChanges && (
              <Badge variant="secondary" className="ml-2">
                {Object.keys(changes).length}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Feature Gates Table */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Configuration</CardTitle>
          <CardDescription>
            Toggle features on/off and change tier requirements in real-time. 
            Changes take effect immediately for all users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {featureGates.map((gate) => {
              const hasLocalChanges = changes[gate.feature_key]
              const effectiveEnabled = getEffectiveValue(gate, 'enabled')
              const effectiveTier = getEffectiveValue(gate, 'tier_required')
              
              return (
                <div
                  key={gate.id}
                  className={`p-4 border rounded-lg transition-all ${
                    hasLocalChanges 
                      ? 'border-primary/50 bg-primary/5' 
                      : 'border-border'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium text-lg">
                          {gate.feature_key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </h3>
                        {hasLocalChanges && (
                          <Badge variant="warning" className="text-xs">
                            Modified
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {gate.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge 
                          variant={effectiveEnabled ? "success" : "secondary"}
                          className="text-xs"
                        >
                          {effectiveEnabled ? "Enabled" : "Disabled"}
                        </Badge>
                        <Badge 
                          variant={effectiveTier === 'free' ? "secondary" : "default"}
                          className="text-xs"
                        >
                          {effectiveTier === 'free' ? "Free Tier" : "Paid Tier"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center space-x-3">
                      <label className="text-sm font-medium">Status:</label>
                      <Switch
                        checked={effectiveEnabled}
                        onCheckedChange={(checked) => 
                          handleToggleEnabled(gate.feature_key, checked)
                        }
                      />
                      <span className="text-sm text-muted-foreground">
                        {effectiveEnabled ? "Active" : "Inactive"}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <label className="text-sm font-medium">Required Tier:</label>
                      <Select
                        value={effectiveTier}
                        onValueChange={(value) => 
                          handleChangeTier(gate.feature_key, value)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free">Free</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Usage Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Usage Statistics</CardTitle>
          <CardDescription>
            Monitor how features are being used across your user base
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold">87%</div>
              <div className="text-sm text-muted-foreground">Features Enabled</div>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold">23</div>
              <div className="text-sm text-muted-foreground">Premium Users</div>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold">156</div>
              <div className="text-sm text-muted-foreground">Free Users</div>
            </div>
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold">12%</div>
              <div className="text-sm text-muted-foreground">Conversion Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}