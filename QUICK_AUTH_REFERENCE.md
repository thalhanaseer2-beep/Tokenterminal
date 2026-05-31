# Quick Auth Reference Card

## Public Pages (No Login Needed)
```
/                    Homepage
/projects            Project explorer
/projects/[id]       Project details
/articles            Articles list
/articles/[id]       Article detail
/sheets              Data sheets
/indexes             Blockchain indexes
/api-docs            API documentation
/integrations        Integrations view
```

## Protected Pages (Login Required)
```
/submit              Submit project
/articles/submit     Submit article
/studio              Studio dashboard
/data-room           Data room
/dashboard           User dashboard
```

## Auth Pages
```
/auth/login          Login form
/auth/sign-up        Sign up form
/auth/error          Error page
```

---

## Navbar States

### NOT Logged In
```
[Home] [Explorer] [Articles] [Sheets] [Indexes] [Products ▼]
                                      [Login] [Sign Up]
```

### Logged In
```
[Home] [Explorer] [Articles] [Sheets] [Indexes] [Products ▼]
                              [Dashboard] [Submit] [Logout]
```

---

## User Flows

### Accessing Protected Page (Not Logged In)
```
User clicks /submit
  ↓
Middleware catches request
  ↓
/auth/login?redirect=/submit
  ↓
User logs in
  ↓
Returns to /submit
```

### Accessing Public Page (Any Status)
```
User clicks /projects
  ↓
Loads immediately (no auth check)
```

---

## Database Approval Workflow

### Projects
```
User submits → approved: false (pending)
  ↓
Admin approves → approved: true
  ↓
Public explorer shows project
```

### Articles
```
User submits → published: false (pending)
  ↓
Admin publishes → published: true
  ↓
Public articles page shows article
```

---

## Key Files

| File | Purpose |
|------|---------|
| `lib/supabase/middleware.ts` | Route protection logic |
| `components/navbar.tsx` | Auth-aware navigation |
| `app/auth/login/page.tsx` | Login with redirect |
| `app/submit/page.tsx` | Protected form |
| `app/dashboard/page.tsx` | User dashboard |
| `app/projects/page.tsx` | Public explorer |

---

## Restricted Routes Array

```typescript
// lib/supabase/middleware.ts
const restrictedPaths = [
  '/submit',
  '/studio',
  '/data-room',
  '/dashboard',
  '/articles/submit',
]
```

---

## Testing Commands

### Test Public Page Access
```bash
# Should load without login
curl http://localhost:3000/projects
curl http://localhost:3000/articles
```

### Test Protected Page Redirect
```bash
# Should redirect to login
curl -L http://localhost:3000/submit
# Check response includes login form
```

---

## Environment Variables Needed
```
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
```

---

## Common Issues

| Issue | Solution |
|-------|----------|
| Public page requires login | Remove from restrictedPaths |
| Protected page not redirecting | Check middleware is running |
| Navbar not updating | Check auth state subscription |
| Redirect not working | Ensure searchParams in Suspense |
| After login goes to wrong page | Check redirect param in URL |

---

## Deployment Checklist

- [ ] Database migrations applied
- [ ] Supabase env vars set
- [ ] Test public pages work
- [ ] Test protected pages redirect
- [ ] Test login/logout flow
- [ ] Test navbar auth state
- [ ] Mobile responsive
- [ ] Ready to deploy!

