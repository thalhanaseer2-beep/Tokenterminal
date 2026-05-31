# TokenTerminal - Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Supabase Setup
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Get your credentials from Project Settings > API
3. Copy `.env.example` to `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

### Step 2: Database Setup
1. In Supabase SQL Editor, run the contents of `scripts/001_create_projects_table.sql`
2. This creates:
   - `projects` table with all columns
   - Row Level Security policies
   - Indexes for performance

### Step 3: Run Locally
```bash
pnpm install
pnpm dev
```
Visit http://localhost:3000

### Step 4: Test Auth
1. Click "Sign In" → "Create one"
2. Sign up with test email: `test@example.com`
3. Password: anything (min 6 chars)
4. Go to Dashboard (you'll be redirected)

### Step 5: Add Test Project
1. Click "Submit Project"
2. Fill in the form:
   - Name: "Test Project"
   - Description: "A test crypto project"
   - URL: "https://example.com"
   - Category: DeFi
   - Chain: Ethereum
3. Submit

### Step 6: Approve Project in Supabase
1. In Supabase SQL Editor, run:
```sql
UPDATE projects SET approved = true WHERE name = 'Test Project';
```

2. Go back to "Projects" page to see it live!

## 📊 Explore Features

- **Landing Page** (`/`): View stats and trending projects
- **Dashboard** (`/dashboard`): View charts (requires login)
- **Projects** (`/projects`): Search and filter crypto projects
- **Submit** (`/submit`): Add your own project (requires login)

## 🎨 Customize Theme

Edit `app/globals.css` to change colors:
```css
--primary: #FFD700;           /* Gold */
--background: #000000;        /* Black */
--secondary: #1a1a1a;         /* Dark */
```

## 🚀 Deploy to Vercel

```bash
vercel deploy
```

Add the same environment variables in Vercel Project Settings > Environment Variables.

## 📝 Project Structure

```
app/                    # Next.js pages and routes
├── page.tsx           # Landing page
├── dashboard/         # Protected dashboard
├── projects/          # Projects listing
├── submit/            # Submit form
├── auth/              # Authentication pages
└── api/               # API routes

components/
└── navbar.tsx         # Navigation

lib/supabase/          # Supabase setup
scripts/               # Database migrations
```

## 🔑 Key Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL     # Your Supabase URL
NEXT_PUBLIC_SUPABASE_ANON_KEY # Supabase anon key
```

## ✅ Features Checklist

- [x] Premium black + gold theme
- [x] Supabase authentication
- [x] Database with RLS
- [x] Interactive Recharts
- [x] Project submission
- [x] Real-time search & filters
- [x] Protected routes
- [x] Responsive design
- [x] API routes
- [x] Deployment ready

## 💡 Tips

- **Approve projects** in Supabase to make them visible
- **Mock data** is auto-generated in Dashboard
- **Charts** update every refresh
- **Search** works client-side for instant results
- **Filters** can be combined for advanced queries

## 🐛 Common Issues

**"NEXT_PUBLIC_SUPABASE_URL is not set"**
- Check `.env.local` has correct variable names
- Restart dev server after creating `.env.local`

**"Database error: relation "projects" does not exist"**
- Run the SQL migration in Supabase SQL Editor
- Check table was created: `SELECT * FROM projects;`

**"Email/Password auth not working"**
- In Supabase, Email Auth might require confirmation
- Disable email confirmation for local testing in Auth > Providers

## 🎯 Next Steps

1. ✅ Customize colors in `app/globals.css`
2. ✅ Add real project data via form
3. ✅ Create admin dashboard for approvals
4. ✅ Add more analytics/charts
5. ✅ Deploy to production

Enjoy building! 🚀

---

For more details, see [README.md](./README.md)
