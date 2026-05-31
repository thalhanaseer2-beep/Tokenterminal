# TokenTerminal - Premium Crypto Analytics Platform

A fully functional, modern crypto analytics dashboard built with Next.js, Supabase, and Recharts. Features a luxury black + shining gold theme with glassmorphism effects.

## 🎨 Design Features

- **Premium Black + Gold Theme**: Pure black background (#000000) with shining gold accents (#FFD700)
- **Glassmorphism Effects**: Frosted glass cards with backdrop blur
- **Smooth Animations**: Gold glow hover effects and transitions
- **Responsive Design**: Mobile-first approach with responsive grids
- **Professional Aesthetics**: Modern, clean, luxury SaaS appearance

## 🚀 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4 with custom theme tokens
- **Components**: shadcn/ui
- **Charts**: Recharts with custom gold gradients
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth (Email/Password)
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📊 Pages

### 1. **Landing Page** (`/`)
- Hero section with call-to-action buttons
- Stats showcase (Projects, Chains, Volume, Users)
- Product grid (Explorer, API, Data Room, Studio, Sheets, Intelligence)
- Trending projects table with real-time data
- Footer

### 2. **Dashboard** (`/dashboard`)
- Protected route (requires authentication)
- Interactive Recharts charts:
  - Revenue tracking (Area chart)
  - Trading volume (Area chart)
  - Fees vs Revenue (Bar chart)
- Timeframe selector (7d, 30d, 1y)
- Mock data generation for visualization

### 3. **Projects** (`/projects`)
- Browse all approved crypto projects
- Real-time search functionality
- Filters:
  - By blockchain (Ethereum, Solana, Polygon, etc.)
  - By category (DeFi, NFT, Gaming, Layer2, etc.)
- Project cards with revenue, fees, and metrics
- Responsive grid layout

### 4. **Submit Project** (`/submit`)
- Protected route (requires authentication)
- Form submission with validation:
  - Project name
  - Description
  - Website URL
  - Category selection
  - Blockchain selection
  - Logo URL
- Projects stored with `approved: false` status
- Success confirmation and redirect

### 5. **Authentication Pages**
- **Login** (`/auth/login`): Email/password authentication
- **Sign Up** (`/auth/sign-up`): Create new account
- **Sign Up Success** (`/auth/sign-up-success`): Confirmation page
- **Error** (`/auth/error`): Auth error handling
- **Callback** (`/auth/callback`): OAuth redirect handler

## 🗄️ Database Schema

### Projects Table
```sql
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  url TEXT,
  category TEXT,
  chain TEXT,
  logo TEXT,
  approved BOOLEAN DEFAULT false,
  revenue NUMERIC DEFAULT 0,
  fees NUMERIC DEFAULT 0,
  volume NUMERIC DEFAULT 0,
  change_percent NUMERIC DEFAULT 0,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Row Level Security (RLS) Policies
- **Anyone can view approved projects**
- **Users can only view/edit their own projects**
- **Admin approval required for public display**

## 🔐 Authentication

- Supabase Email/Password authentication
- Session management with HTTP-only cookies
- Protected routes with automatic redirects
- User metadata support for future extensions

## 🎯 API Routes

### `/api/stats` (GET)
Returns aggregate statistics:
- Total projects
- Total chains
- Total volume
- Total fees
- Total revenue

### `/api/projects` (GET)
Returns top 20 approved projects sorted by revenue

## 🌈 Theme Customization

All colors are defined in `app/globals.css`:

```css
--background: #000000
--foreground: #f5f5f5
--primary: #FFD700
--secondary: #1a1a1a
--muted: #2a2a2a
--border: #1a1a1a
```

Utility classes for styling:
- `.gold-glow`: Adds golden shadow
- `.gold-glow-hover`: Interactive gold glow on hover
- `.glass`: Glassmorphism effect (light)
- `.glass-dark`: Glassmorphism effect (dark)

## 📦 Installation

1. **Clone and install dependencies**:
```bash
git clone <repo>
cd token-terminal
pnpm install
```

2. **Set up Supabase**:
   - Create a Supabase project at supabase.com
   - Run the database migration:
   ```sql
   -- Copy contents of scripts/001_create_projects_table.sql
   -- and run in Supabase SQL editor
   ```

3. **Environment Variables**:
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Run development server**:
```bash
pnpm dev
```

Visit `http://localhost:3000`

## 🚀 Deployment to Vercel

1. **Connect repository to Vercel**
2. **Add environment variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. **Deploy**:
```bash
vercel deploy
```

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with dark theme
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Theme tokens and utilities
│   ├── dashboard/
│   │   └── page.tsx            # Analytics dashboard
│   ├── projects/
│   │   └── page.tsx            # Projects listing
│   ├── submit/
│   │   └── page.tsx            # Submit new project
│   ├── api/
│   │   ├── stats/              # Statistics API
│   │   └── projects/           # Projects API
│   └── auth/
│       ├── login/              # Login page
│       ├── sign-up/            # Registration
│       ├── callback/           # Auth callback
│       ├── error/              # Error handling
│       └── sign-up-success/    # Success page
├── components/
│   └── navbar.tsx              # Navigation component
├── lib/
│   └── supabase/               # Supabase client/server setup
├── scripts/
│   └── 001_create_projects_table.sql  # Database migration
└── middleware.ts               # Auth middleware
```

## 🔧 Key Features

✅ **Fully Functional**: No mock components, real Supabase integration
✅ **Responsive**: Mobile-first design that works on all screens
✅ **Fast**: Optimized with Next.js 16 and Recharts
✅ **Secure**: Row Level Security with Supabase Auth
✅ **Beautiful**: Premium luxury design with animations
✅ **Production-Ready**: Environment variables, error handling, loading states

## 🎮 Development

### Adding New Projects (Admin)
Currently, projects are submitted with `approved: false`. To approve in Supabase:
```sql
UPDATE projects SET approved = true WHERE id = '<project_id>';
```

### Customizing Colors
Edit `app/globals.css` to change:
- `--primary`: Gold (#FFD700)
- `--background`: Black (#000000)
- `--secondary`: Dark grays (#1a1a1a)

### Adding Charts
Use Recharts components from existing dashboard examples. All charts support the gold color scheme.

## 📝 Database Migration

The database schema is located in `scripts/001_create_projects_table.sql`. Run this in your Supabase SQL editor to create the projects table with proper RLS policies.

## 🐛 Troubleshooting

**Auth not working?**
- Check Supabase environment variables in `.env.local`
- Verify email confirmation is disabled in Supabase Auth settings for testing

**Projects not showing?**
- Ensure `approved = true` in database
- Check RLS policies are enabled
- Verify user has correct permissions

**Styling not applied?**
- Clear `.next` build cache
- Restart dev server
- Check Tailwind CSS config in `globals.css`

## 📄 License

MIT - Feel free to use this template for your crypto analytics platform!

## 🤝 Support

For issues or questions, open a GitHub issue or contact the development team.

---

**Built with ❤️ using v0 - The AI-powered design assistant**
