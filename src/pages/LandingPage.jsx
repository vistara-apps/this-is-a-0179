import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { 
  Zap, 
  Shield, 
  Database, 
  CreditCard, 
  Rocket, 
  ArrowRight,
  Check,
  Star,
  Github,
  ExternalLink,
  Play
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Zero-to-Payment Boilerplate',
    description: 'Pre-wired Next.js 14 app with Supabase auth, Stripe subscriptions, and working CRUD interface. Deploy in 5 minutes.',
    badge: 'Core'
  },
  {
    icon: Shield,
    title: 'Feature-Gating Engine',
    description: 'Drop-in React components with visual configurator. Change pricing models without redeploying code.',
    badge: 'Premium'
  },
  {
    icon: Database,
    title: 'Interactive Demo Environment',
    description: 'Auto-generated demo with seeded data. Let users explore your product before signing up.',
    badge: 'Growth'
  },
  {
    icon: CreditCard,
    title: 'One-Click Deploy Kit',
    description: 'Vercel button, CI/CD, status page, and social proof templates. Professional from day one.',
    badge: 'DevOps'
  }
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Indie Founder',
    content: 'Launched my SaaS in 2 hours instead of 2 weeks. The feature gating saved me so much time.',
    avatar: 'SC'
  },
  {
    name: 'Marcus Johnson',
    role: 'Developer',
    content: 'Best $49 I ever spent. The Stripe integration alone would have taken me days to figure out.',
    avatar: 'MJ'
  }
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">ShipStack</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/demo" className="text-muted-foreground hover:text-foreground transition-colors">
                Demo
              </Link>
              <Link to="/status" className="text-muted-foreground hover:text-foreground transition-colors">
                Status
              </Link>
              <Button asChild variant="ghost" size="sm">
                <Link to="/auth">Sign In</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4" variant="secondary">
            <Star className="mr-1 h-3 w-3" />
            Launch your SaaS faster
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Launch your SaaS in <span className="gradient-text">60 seconds</span>, not 60 hours
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Production-ready Next.js starter kit with auth, payments, database, and deployment 
            pre-configured. Go from idea to paying customers in under an hour.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="gradient" className="group">
              <Github className="mr-2 h-5 w-5" />
              Deploy to Vercel
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button asChild size="lg" variant="outline">
              <Link to="/demo">
                <Play className="mr-2 h-4 w-4" />
                Try Live Demo
              </Link>
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mt-4">
            $49 one-time purchase • Lifetime updates • No subscription
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to ship fast</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stop rebuilding the same auth, payment, and deployment setup. 
              Focus on your unique value proposition.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-card-hover transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">{feature.badge}</Badge>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Trusted by indie founders</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-left">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to ship your SaaS?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join hundreds of founders who chose speed over reinventing the wheel.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="gradient" className="group">
              <Rocket className="mr-2 h-5 w-5" />
              Get ShipStack Now - $49
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button asChild size="lg" variant="outline">
              <Link to="/demo">
                <ExternalLink className="mr-2 h-4 w-4" />
                Explore Demo First
              </Link>
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-green-400" />
              One-time payment
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-green-400" />
              Lifetime updates
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-green-400" />
              Source code included
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="h-6 w-6 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold gradient-text">ShipStack</span>
            </div>
            
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/status" className="hover:text-foreground transition-colors">Status</Link>
              <a href="#" className="hover:text-foreground transition-colors">Docs</a>
              <a href="#" className="hover:text-foreground transition-colors">Support</a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2024 ShipStack. Built for founders who ship fast.
          </div>
        </div>
      </footer>
    </div>
  )
}