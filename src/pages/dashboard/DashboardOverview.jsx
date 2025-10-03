import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { FreeTierBanner } from '../../components/features/PaidFeature'
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ArrowRight,
  Crown,
  CheckCircle,
  Clock
} from 'lucide-react'

const stats = [
  {
    name: 'Total Leads',
    value: '12',
    change: '+2 this week',
    icon: Users,
    color: 'text-blue-400'
  },
  {
    name: 'Conversion Rate',
    value: '25%',
    change: '+5% this month',
    icon: TrendingUp,
    color: 'text-green-400'
  },
  {
    name: 'Revenue',
    value: '$0',
    change: 'Start tracking',
    icon: DollarSign,
    color: 'text-yellow-400'
  },
  {
    name: 'Active Today',
    value: '3',
    change: 'Last 24 hours',
    icon: Activity,
    color: 'text-purple-400'
  }
]

const quickActions = [
  {
    title: 'Add New Lead',
    description: 'Quickly add a new lead to your pipeline',
    href: '/dashboard/leads',
    icon: Users,
    variant: 'default'
  },
  {
    title: 'View Analytics',
    description: 'Check your conversion metrics',
    href: '/dashboard',
    icon: TrendingUp,
    variant: 'outline'
  }
]

const onboardingSteps = [
  { title: 'Create your account', completed: true },
  { title: 'Add your first lead', completed: false },
  { title: 'Customize your settings', completed: false },
  { title: 'Upgrade to premium', completed: false }
]

export default function DashboardOverview() {
  const { user, upgradeSubscription } = useAuth()
  const isPaid = user?.role === 'paid' || user?.subscription_status === 'active'

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name || user?.email?.split('@')[0]}!
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's what's happening with your SaaS today.
        </p>
      </div>

      {/* Free Tier Banner */}
      <FreeTierBanner>
        <Button onClick={upgradeSubscription} size="sm" variant="gradient">
          <Crown className="mr-1 h-3 w-3" />
          Upgrade
        </Button>
      </FreeTierBanner>

      {/* Onboarding Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-400" />
            Getting Started
          </CardTitle>
          <CardDescription>
            Complete these steps to get the most out of ShipStack
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {onboardingSteps.map((step, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`h-5 w-5 rounded-full flex items-center justify-center ${
                  step.completed 
                    ? 'bg-green-400 text-green-900' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="h-3 w-3" />
                  ) : (
                    <Clock className="h-3 w-3" />
                  )}
                </div>
                <span className={step.completed ? 'text-foreground' : 'text-muted-foreground'}>
                  {step.title}
                </span>
                {step.completed && (
                  <Badge variant="success" className="text-xs">
                    Complete
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-muted/50 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        {quickActions.map((action) => (
          <Card key={action.title} className="group hover:shadow-card-hover transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <action.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{action.title}</CardTitle>
                  <CardDescription>{action.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Button asChild variant={action.variant} className="w-full group">
                <Link to={action.href}>
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Your latest leads and interactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No recent activity</h3>
            <p className="text-muted-foreground mb-4">
              Start by adding your first lead to see activity here.
            </p>
            <Button asChild>
              <Link to="/dashboard/leads">
                <Users className="mr-2 h-4 w-4" />
                Add Your First Lead
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}