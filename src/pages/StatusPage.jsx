import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { 
  Zap, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Clock,
  Activity,
  Database,
  CreditCard,
  Shield,
  Globe
} from 'lucide-react'

const services = [
  {
    name: 'API Gateway',
    status: 'operational',
    uptime: '99.9%',
    responseTime: '120ms',
    icon: Globe
  },
  {
    name: 'Authentication',
    status: 'operational',
    uptime: '99.8%',
    responseTime: '95ms',
    icon: Shield
  },
  {
    name: 'Database',
    status: 'operational',
    uptime: '99.9%',
    responseTime: '45ms',
    icon: Database
  },
  {
    name: 'Payment Processing',
    status: 'operational',
    uptime: '99.7%',
    responseTime: '200ms',
    icon: CreditCard
  }
]

const incidents = [
  {
    id: 1,
    title: 'Minor API Latency Increase',
    description: 'Temporary increase in API response times due to high traffic.',
    status: 'resolved',
    severity: 'minor',
    createdAt: '2024-12-15T10:30:00Z',
    resolvedAt: '2024-12-15T11:15:00Z'
  },
  {
    id: 2,
    title: 'Scheduled Database Maintenance',
    description: 'Planned maintenance window for database optimization.',
    status: 'completed',
    severity: 'maintenance',
    createdAt: '2024-12-10T02:00:00Z',
    resolvedAt: '2024-12-10T04:00:00Z'
  }
]

const getStatusIcon = (status) => {
  switch (status) {
    case 'operational':
      return <CheckCircle className="h-5 w-5 text-green-400" />
    case 'degraded':
      return <AlertTriangle className="h-5 w-5 text-yellow-400" />
    case 'outage':
      return <XCircle className="h-5 w-5 text-red-400" />
    default:
      return <Clock className="h-5 w-5 text-gray-400" />
  }
}

const getStatusColor = (status) => {
  switch (status) {
    case 'operational':
      return 'success'
    case 'degraded':
      return 'warning'
    case 'outage':
      return 'error'
    default:
      return 'secondary'
  }
}

const getSeverityColor = (severity) => {
  switch (severity) {
    case 'critical':
      return 'error'
    case 'major':
      return 'warning'
    case 'minor':
      return 'secondary'
    case 'maintenance':
      return 'default'
    default:
      return 'secondary'
  }
}

export default function StatusPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const overallStatus = services.every(s => s.status === 'operational') 
    ? 'operational' 
    : 'degraded'

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">ShipStack</span>
            </Link>
            
            <div className="text-sm text-muted-foreground">
              Last updated: {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* Overall Status */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                {getStatusIcon(overallStatus)}
                <h1 className="text-3xl font-bold">System Status</h1>
              </div>
              <Badge variant={getStatusColor(overallStatus)} className="text-lg px-4 py-2">
                {overallStatus === 'operational' ? 'All Systems Operational' : 'Some Services Degraded'}
              </Badge>
              <p className="text-muted-foreground mt-4">
                Monitor the real-time status of ShipStack services and infrastructure.
              </p>
            </div>

            {/* Services Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Service Status
                </CardTitle>
                <CardDescription>
                  Current operational status of all ShipStack services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.name} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted/50">
                          <service.icon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium">{service.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {service.uptime} uptime • {service.responseTime} avg response
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {getStatusIcon(service.status)}
                        <Badge variant={getStatusColor(service.status)} className="capitalize">
                          {service.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Incident History */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Incidents</CardTitle>
                <CardDescription>
                  Latest incidents and maintenance windows
                </CardDescription>
              </CardHeader>
              <CardContent>
                {incidents.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Recent Incidents</h3>
                    <p className="text-muted-foreground">
                      All systems have been running smoothly.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {incidents.map((incident) => (
                      <div key={incident.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium">{incident.title}</h3>
                          <div className="flex gap-2">
                            <Badge variant={getSeverityColor(incident.severity)} className="text-xs">
                              {incident.severity}
                            </Badge>
                            <Badge variant="success" className="text-xs">
                              {incident.status}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {incident.description}
                        </p>
                        <div className="text-xs text-muted-foreground">
                          <div>Started: {new Date(incident.createdAt).toLocaleString()}</div>
                          {incident.resolvedAt && (
                            <div>Resolved: {new Date(incident.resolvedAt).toLocaleString()}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>
                  Key performance indicators for the last 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">99.9%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold">127ms</div>
                    <div className="text-sm text-muted-foreground">Avg Response</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold">1.2M</div>
                    <div className="text-sm text-muted-foreground">Requests</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold">0</div>
                    <div className="text-sm text-muted-foreground">Errors</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Footer */}
            <div className="text-center text-sm text-muted-foreground">
              <p>
                Questions about our status? Contact{' '}
                <a href="mailto:support@shipstack.dev" className="text-primary hover:text-primary/80">
                  support@shipstack.dev
                </a>
              </p>
              <p className="mt-2">
                <Link to="/" className="text-primary hover:text-primary/80">
                  ← Back to ShipStack
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}