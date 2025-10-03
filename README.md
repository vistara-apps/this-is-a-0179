# ShipStack - SaaS Starter Kit

Launch your SaaS in 60 seconds, not 60 hours. A production-ready starter kit with auth, payments, database, and deployment pre-configured.

## ✨ Features

- **Zero-to-Payment Boilerplate**: Pre-wired authentication, Stripe subscriptions, and CRUD interface
- **Feature-Gating Engine**: Dynamic feature controls without code changes
- **Interactive Demo Environment**: Let users explore before signing up
- **One-Click Deploy Kit**: Vercel deployment with CI/CD and status page
- **Modern UI**: Shadcn/ui components with dark mode and responsive design

## 🚀 Quick Start

### Demo Mode

This starter kit includes a demo mode that works without any configuration:

```bash
npm install --legacy-peer-deps
npm run dev
```

Visit `http://localhost:5173/demo` to explore the full feature set.

### Production Setup

1. **Deploy to Vercel**
   
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/shipstack)

2. **Environment Variables**
   
   Copy `.env.example` to `.env` and configure:
   
   ```bash
   # Supabase (Database & Auth)
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # Stripe (Payments)
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

3. **Database Setup**
   
   Run these SQL commands in your Supabase SQL editor:
   
   ```sql
   -- Create users table
   CREATE TABLE users (
     id UUID REFERENCES auth.users ON DELETE CASCADE,
     email TEXT NOT NULL,
     name TEXT,
     role TEXT DEFAULT 'free' CHECK (role IN ('free', 'paid', 'admin')),
     stripe_customer_id TEXT,
     subscription_status TEXT CHECK (subscription_status IN ('active', 'canceled', 'trialing')),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
     PRIMARY KEY (id)
   );
   
   -- Create leads table
   CREATE TABLE leads (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'converted')),
     notes TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
   );
   
   -- Enable RLS
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
   
   -- Create policies
   CREATE POLICY "Users can view own data" ON users FOR ALL USING (auth.uid() = id);
   CREATE POLICY "Users can view own leads" ON leads FOR ALL USING (auth.uid() = user_id);
   ```

## 🏗️ Architecture

### Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Shadcn/ui
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL (Supabase)
- **Payments**: Stripe Subscriptions
- **Deployment**: Vercel

### Core Features

#### Authentication Flow
- Email/password and magic link login
- Role-based access control (free/paid/admin)
- Session management with middleware protection

#### Feature Gating
- Dynamic feature toggles via admin panel
- Real-time updates without code deployment
- Granular tier-based access control

#### Payment Integration
- Stripe Checkout for subscriptions
- Webhook handling for status updates
- Automatic feature unlocking

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base components (Button, Card, etc.)
│   ├── features/       # Feature-specific components
│   └── layout/         # Layout components
├── contexts/           # React contexts (Auth, FeatureGate, Toast)
├── pages/              # Route components
│   ├── dashboard/      # Dashboard pages
│   └── ...
├── lib/                # Utilities and helpers
└── main.jsx           # App entry point
```

## 🎨 Customization

### Design System

The starter uses a custom design system built on Tailwind CSS:

```css
/* Primary colors */
--primary: hsl(262, 83%, 58%)    /* Purple */
--accent: hsl(182, 100%, 42%)    /* Cyan */
--background: hsl(240, 10%, 4%)  /* Dark */
```

### Adding Features

1. **Create the component**:
   ```jsx
   // src/components/features/MyFeature.jsx
   export const MyFeature = () => {
     return <PaidFeature featureKey="my_feature">
       {/* Your feature content */}
     </PaidFeature>
   }
   ```

2. **Add to feature gates**:
   ```jsx
   // Update defaultFeatureGates in FeatureGateContext.jsx
   {
     feature_key: 'my_feature',
     tier_required: 'paid',
     enabled: true,
     description: 'My awesome feature'
   }
   ```

## 🔒 Security

- Row Level Security (RLS) policies on all tables
- Server-side session validation
- CSRF protection via Supabase
- Environment variable protection

## 📊 Monitoring

- Built-in status page at `/status`
- Health checks for all services
- Incident tracking and reporting
- Performance metrics dashboard

## 🚢 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Manual Deployment

```bash
npm run build
npm run preview  # Test production build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details.

## 🎯 Roadmap

- [ ] Multi-tenant support
- [ ] Advanced analytics dashboard
- [ ] Email templates and automation
- [ ] API rate limiting
- [ ] Mobile app starter
- [ ] Docker containerization

## 💬 Support

- 📧 Email: support@shipstack.dev
- 💬 Discord: [Join our community](https://discord.gg/shipstack)
- 📖 Docs: [docs.shipstack.dev](https://docs.shipstack.dev)

---

Built with ❤️ for founders who ship fast.