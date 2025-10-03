import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { 
  User, 
  Mail, 
  Shield, 
  CreditCard, 
  Bell,
  Crown,
  Check,
  ExternalLink
} from 'lucide-react'

export default function SettingsPage() {
  const { user, upgradeSubscription } = useAuth()
  const { toast } = useToast()
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  })

  const isPaid = user?.role === 'paid' || user?.subscription_status === 'active'

  const handleProfileUpdate = (e) => {
    e.preventDefault()
    // In a real app, this would update the user profile in Supabase
    toast.success('Profile updated successfully!')
  }

  const handleInputChange = (e) => {
    setProfileData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Information
              </CardTitle>
              <CardDescription>
                Update your personal information and display preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={profileData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                  />
                </div>
                
                <Button type="submit">
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Account Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Account Security
              </CardTitle>
              <CardDescription>
                Manage your password and security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <div className="font-medium">Password</div>
                  <div className="text-sm text-muted-foreground">
                    Last updated 30 days ago
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Change Password
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <div className="font-medium">Two-Factor Authentication</div>
                  <div className="text-sm text-muted-foreground">
                    Add an extra layer of security
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Setup 2FA
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>
                Configure how you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <div className="font-medium">Email Notifications</div>
                  <div className="text-sm text-muted-foreground">
                    Receive updates about your leads and account
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Configure
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Subscription Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Subscription
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <Badge 
                  variant={isPaid ? 'success' : 'secondary'} 
                  className="mb-3"
                >
                  {isPaid ? 'Premium' : 'Free Plan'}
                </Badge>
                
                <div className="space-y-2">
                  <div className="font-medium">
                    {isPaid ? 'Premium Plan' : 'Free Plan'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {isPaid 
                      ? 'All features unlocked'
                      : 'Limited features available'
                    }
                  </div>
                </div>
              </div>
              
              {!isPaid && (
                <Button 
                  onClick={upgradeSubscription}
                  variant="gradient" 
                  className="w-full"
                >
                  <Crown className="mr-2 h-4 w-4" />
                  Upgrade to Premium
                </Button>
              )}
              
              {isPaid && (
                <div className="space-y-3">
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Billing Portal
                  </Button>
                  <Button variant="ghost" className="w-full text-red-400 hover:text-red-300">
                    Cancel Subscription
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Plan Features */}
          <Card>
            <CardHeader>
              <CardTitle>
                {isPaid ? 'Premium Features' : 'Upgrade Benefits'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-400" />
                  <span className="text-sm">Unlimited leads</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className={`h-4 w-4 ${isPaid ? 'text-green-400' : 'text-muted-foreground'}`} />
                  <span className={`text-sm ${!isPaid ? 'text-muted-foreground' : ''}`}>
                    CSV export
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className={`h-4 w-4 ${isPaid ? 'text-green-400' : 'text-muted-foreground'}`} />
                  <span className={`text-sm ${!isPaid ? 'text-muted-foreground' : ''}`}>
                    Advanced filters
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className={`h-4 w-4 ${isPaid ? 'text-green-400' : 'text-muted-foreground'}`} />
                  <span className={`text-sm ${!isPaid ? 'text-muted-foreground' : ''}`}>
                    API access
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className={`h-4 w-4 ${isPaid ? 'text-green-400' : 'text-muted-foreground'}`} />
                  <span className={`text-sm ${!isPaid ? 'text-muted-foreground' : ''}`}>
                    Priority support
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Info */}
          <Card>
            <CardHeader>
              <CardTitle>Account Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">
                <div className="text-muted-foreground">User ID</div>
                <div className="font-mono text-xs">{user?.id}</div>
              </div>
              <div className="text-sm">
                <div className="text-muted-foreground">Role</div>
                <div className="capitalize">{user?.role}</div>
              </div>
              <div className="text-sm">
                <div className="text-muted-foreground">Member since</div>
                <div>December 2024</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}