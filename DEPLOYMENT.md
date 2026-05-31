# TokenTerminal - Deployment Guide

## 🚀 Vercel Deployment (Recommended)

### Prerequisites
- GitHub account (optional, but recommended)
- Vercel account
- Supabase project with database

### Step 1: Push Code to GitHub (Optional)
```bash
git init
git add .
git commit -m "Initial commit: TokenTerminal crypto analytics platform"
git remote add origin https://github.com/your-username/token-terminal.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your repository (or paste the Git URL)
4. Configure project settings:
   - Framework: Next.js
   - Root Directory: ./
   - Build command: `pnpm build`
   - Output directory: `.next`

### Step 3: Add Environment Variables
In Vercel Dashboard > Settings > Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 4: Deploy
Click "Deploy" - Vercel will automatically build and deploy!

Your site will be live at `https://your-project.vercel.app`

---

## 🗄️ Database Setup for Production

### In Supabase Dashboard:

1. **Create a new project** (or use existing)
2. **Copy credentials** from Settings > API:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Anon Key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. **Run database migration**:
   - Go to SQL Editor
   - Click "New Query"
   - Copy contents of `scripts/001_create_projects_table.sql`
   - Click "Run"
   - Verify the `projects` table was created

4. **Configure RLS (Row Level Security)**:
   - Go to Authentication > Policies
   - Verify the policies are applied to `projects` table
   - Should see 5 policies (view approved, view own, insert, update, delete)

5. **Test the connection**:
   - In SQL Editor, run:
   ```sql
   SELECT * FROM projects LIMIT 1;
   ```

---

## 🔐 Production Security Checklist

- [ ] **Use environment variables** (never hardcode credentials)
- [ ] **Enable Row Level Security** on all tables
- [ ] **Configure email verification** for new users in Auth
- [ ] **Set up custom domain** if needed
- [ ] **Enable CORS** for your domain
- [ ] **Regular backups** enabled in Supabase
- [ ] **Monitor usage** and set up alerts

### Enable Email Verification (Production)

In Supabase Dashboard > Authentication > Providers > Email:

1. Enable "Confirm email"
2. Set redirect URL to: `https://your-domain.com/auth/callback`
3. Users must verify email before account is active

### Configure CORS

In Supabase Dashboard > Authentication > URL Configuration:

Add your production domain:
- `https://your-domain.com`
- `https://www.your-domain.com`

---

## 📊 Monitoring & Maintenance

### Check Logs
```bash
# View Vercel logs
vercel logs

# Or in Vercel Dashboard > Deployments > Runtime Logs
```

### Database Health
- Supabase Dashboard > Database > Health
- Check for slow queries
- Monitor storage usage

### Performance
- Vercel Dashboard > Analytics
- Check Core Web Vitals
- Monitor API response times

---

## 🔄 Continuous Deployment

### Auto-deploy on Git Push

Vercel automatically deploys when you push to your main branch:

```bash
# Make changes
git add .
git commit -m "Update landing page copy"
git push

# Automatically deployed to Vercel! ✨
```

### Rollback
In Vercel Dashboard > Deployments, click a previous deployment to rollback.

---

## 🚨 Troubleshooting

### "Cannot find module '@supabase/ssr'"
- Ensure `pnpm install` completed successfully
- Vercel should auto-install, but if not:
  - Click "Settings" > "Build Command"
  - Change to: `pnpm install && pnpm build`

### Database Connection Errors
- Check environment variables are set correctly
- Verify Supabase project is active
- Check RLS policies aren't blocking queries
- Test in Supabase SQL Editor first

### Auth Redirects Not Working
- Set correct redirect URL in Supabase:
  - Production: `https://yourdomain.com/auth/callback`
  - Development: `http://localhost:3000/auth/callback`

### Projects Not Appearing
- Verify `approved = true` in database
- Check user has permission to view (RLS)
- Clear browser cache

---

## 📈 Scaling

### Database Optimization
- Add indexes for frequently filtered columns
- Use pagination for large result sets
- Consider caching with Vercel KV

### Performance
- Enable Next.js image optimization
- Use CDN for static assets (Vercel does this automatically)
- Monitor database query performance

### Backup Strategy
- Daily backups in Supabase (included)
- Manual export of critical data monthly
- Version control for schema changes

---

## 🔑 Managing Secrets

### Local Development
```bash
# Copy .env.example to .env.local
cp .env.example .env.local

# Fill in your Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

### Production (Vercel)
Never commit `.env.local` to git!

Use Vercel Environment Variables:
- Dashboard > Settings > Environment Variables
- Add `NEXT_PUBLIC_*` variables
- They're automatically injected at build time

---

## 🎯 Custom Domain

### Vercel Domain
Free `*.vercel.app` domain included

### Custom Domain
1. Go to Vercel Dashboard > Settings > Domains
2. Add your domain
3. Follow DNS configuration instructions
4. SSL certificate automatically issued

---

## 📱 Mobile Optimization

The app is already mobile-responsive! Test on:
- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)

Use Vercel Analytics to monitor mobile performance.

---

## 🔔 Notifications & Alerts

Set up alerts in Supabase:
- Go to Settings > Notifications
- Add email for alerts
- Enable error notifications

---

## 💡 Tips for Production

1. **Test thoroughly locally** before deploying
2. **Use preview deployments** for testing (Vercel does this automatically for PRs)
3. **Monitor first deployment** for errors
4. **Enable Vercel analytics** to track usage
5. **Keep dependencies updated** monthly
6. **Review Supabase logs** weekly

---

## 🆘 Support

### Vercel Issues
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Support](https://vercel.com/help)

### Supabase Issues
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Support](https://supabase.com/support)

### Next.js Issues
- [Next.js Documentation](https://nextjs.org/docs)

---

## 📝 Post-Deployment Checklist

- [ ] Site loads without errors
- [ ] Login/signup works
- [ ] Projects page displays
- [ ] Dashboard charts render
- [ ] Submit form works
- [ ] Mobile layout responsive
- [ ] No console errors
- [ ] Analytics working
- [ ] Email verification (if enabled) works
- [ ] Database backups enabled

---

**You're ready to launch! 🚀**
