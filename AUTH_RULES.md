# Authentication & Access Rules - TokenTerminal

## Overview
This document outlines the public and restricted access rules for the TokenTerminal platform.

## 🔓 PUBLIC ACCESS (No Login Required)

Users can freely browse and read all public content without logging in.

### Public Pages

| Page | Path | Description |
|------|------|-------------|
| Homepage | `/` | Landing page with hero, stats, and featured projects |
| Explorer | `/projects` | Browse and search all approved projects |
| Project Details | `/projects/[id]` | View individual project information and metrics |
| Sheets | `/sheets` | View public data tables and spreadsheets |
| Articles | `/articles` | Read all published articles |
| Article Details | `/articles/[id]` | View individual article content |
| API Documentation | `/api-docs` | Developer documentation and API reference |
| Indexes | `/indexes` | View blockchain indexes and metrics |
| Integrations | `/integrations` | View available integrations (view only) |

### What Users Can Do When NOT Logged In
- ✓ View all approved projects and their metrics
- ✓ Search projects by name, chain, or category
- ✓ Read published articles
- ✓ Access API documentation
- ✓ Browse integrations
- ✓ View data sheets and tables
- ✓ Explore indexes and metrics

---

## 🔐 RESTRICTED ACCESS (Login Required)

Users must be authenticated to access these features.

### Restricted Pages

| Page | Path | Description |
|------|------|-------------|
| Submit Project | `/submit` | Create and submit new projects |
| Submit Article | `/articles/submit` | Write and publish articles |
| Studio | `/studio` | Create custom dashboards |
| Data Room | `/data-room` | Premium analytics and data access |
| User Dashboard | `/dashboard` | Personal analytics and submissions |

### What Users Can Do When Logged In
- ✓ Submit new projects for approval
- ✓ Write and submit articles for review
- ✓ Create custom dashboards in Studio
- ✓ Access Data Room with premium analytics
- ✓ View personal dashboard with submissions
- ✓ Manage profile and settings

---

## 🛡️ Authentication Behavior

### User NOT Logged In - Accessing Restricted Pages

**Scenario:** User clicks on `/submit` without logging in

**Behavior:**
1. Middleware checks authentication status
2. If not authenticated, redirect to login page
3. Login page retains the `redirect` query parameter (e.g., `/auth/login?redirect=/submit`)
4. After successful login, user is automatically sent back to the originally requested page

**Code Flow:**
```typescript
// middleware.ts - Protects restricted routes
const restrictedPaths = ['/submit', '/studio', '/data-room', '/dashboard', '/articles/submit']

if (isRestrictedPath && !user) {
  const url = request.nextUrl.clone()
  url.pathname = '/auth/login'
  url.searchParams.set('redirect', request.nextUrl.pathname)
  return NextResponse.redirect(url)
}
```

### User IS Logged In - Accessing Restricted Pages

**Scenario:** User clicks on `/submit` and is already logged in

**Behavior:**
1. Middleware verifies authentication
2. User has access - page loads normally
3. User can interact with restricted features

---

## 📱 Navbar Behavior

The navbar displays different options based on authentication status.

### When NOT Logged In
```
| Home | Explorer | Articles | Sheets | Indexes | Products ↓ | [Login] [Sign Up]
```

### When Logged In
```
| Home | Explorer | Articles | Sheets | Indexes | Products ↓ | [Dashboard] [Submit] [Logout]
```

### Navbar Components
- **Home Button**: Always visible, links to `/`
- **Explorer**: Always visible, links to `/projects`
- **Articles**: Always visible, links to `/articles`
- **Sheets**: Always visible, links to `/sheets`
- **Indexes**: Always visible, links to `/indexes`
- **Products Dropdown**: Shows all products with Pro badges on restricted features
- **Auth Section**: Changes based on login status

---

## 📊 Content Visibility Rules

### Projects
- **Anyone can view**: All approved projects are publicly visible
- **Only logged-in users can submit**: Submit project form requires login
- **Submission status**:
  - Submitted projects start with `approved: false`
  - Admin must approve before visibility
  - Only approved projects show in public explorer

### Articles
- **Anyone can read**: Published articles are publicly readable
- **Only logged-in users can submit**: Submit article form requires login
- **Submission status**:
  - Submitted articles start with `published: false`
  - Requires admin review before publication
  - Only published articles visible in public articles page

### Data & Analytics
- **Public data**: All approved project metrics are public
- **No login wall**: Browsing requires no authentication
- **Premium features**: Studio and Data Room require login

---

## 🔄 User Flow Examples

### Example 1: Anonymous User Browsing
```
User arrives at / (homepage)
  → Navbar shows Login/Sign Up
  → User clicks Explorer
  → Can view all approved projects ✓
  → User clicks Submit Project button
  → Middleware redirects to /auth/login?redirect=/submit
  → User sees login form
```

### Example 2: Authenticated User
```
User is logged in (has session)
  → Navbar shows Dashboard, Submit, Logout
  → User clicks Dashboard
  → Page loads normally ✓
  → User clicks Submit Project
  → Form page loads with authentication context ✓
```

### Example 3: User Submitting Project
```
Anonymous user clicks "Submit Project"
  → Redirected to /auth/login?redirect=/submit
  → User creates account via Sign Up
  → After signup, auto-redirected to /submit ✓
  → User fills form and submits
  → Project created with approved: false
  → Project appears in user's dashboard (pending)
  → After admin approval → appears in public explorer
```

---

## 🚀 Implementation Details

### Middleware Protection (`lib/supabase/middleware.ts`)

```typescript
const restrictedPaths = [
  '/submit',
  '/studio',
  '/data-room',
  '/dashboard',
  '/articles/submit',
]

const isRestrictedPath = restrictedPaths.some(path => 
  request.nextUrl.pathname.startsWith(path)
)

if (isRestrictedPath && !user) {
  const url = request.nextUrl.clone()
  url.pathname = '/auth/login'
  url.searchParams.set('redirect', request.nextUrl.pathname)
  return NextResponse.redirect(url)
}
```

### Navbar Auth Check (`components/navbar.tsx`)

```typescript
// Get current user
const { data: { user } } = await supabase.auth.getUser()

// Listen for auth changes
supabase.auth.onAuthStateChange((_event, session) => {
  setUser(session?.user ?? null)
})

// Render based on user state
{user ? (
  <> {/* Show Dashboard, Submit, Logout */} </>
) : (
  <> {/* Show Login, Sign Up */} </>
)}
```

### Login Redirect (`app/auth/login/page.tsx`)

```typescript
const redirectTo = searchParams.get('redirect') || '/dashboard'

// After successful login
router.push(redirectTo)
```

---

## 📋 Checklist for Developers

When adding new pages, follow this checklist:

- [ ] Public page? Add to navbar, no auth middleware needed
- [ ] Restricted page? Add to `restrictedPaths` in middleware
- [ ] Need user context? Use `createClient()` and `getUser()`
- [ ] Show login prompt? Use middleware redirect (no inline popup needed)
- [ ] Approve content? Set `approved: true` or `published: true` in database
- [ ] Test flow? Try accessing while logged out, then logged in

---

## 🔍 Route Summary

### Public Routes (No Auth Required)
```
GET  /                    # Homepage
GET  /projects            # Project explorer
GET  /projects/:id        # Project details
GET  /articles            # Articles list
GET  /articles/:id        # Article details
GET  /sheets              # Data sheets
GET  /indexes             # Indexes
GET  /api-docs            # API documentation
GET  /integrations        # View integrations
```

### Protected Routes (Auth Required)
```
GET  /submit              # Submit project form
POST /api/projects        # Create project
GET  /articles/submit     # Submit article form
POST /api/articles/submit # Create article
GET  /studio              # Custom dashboards
GET  /data-room           # Premium analytics
GET  /dashboard           # User dashboard
```

---

## 🔧 Environment Variables

No special environment variables needed for auth rules. The system uses:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase instance URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public API key

Both are required for Supabase authentication to work.

---

## 📞 Support

For auth issues:
1. Check that user is properly authenticated: `supabase.auth.getUser()`
2. Verify middleware is protecting correct routes
3. Check browser cookies have `sb-` prefix (Supabase session cookies)
4. Review browser DevTools Network tab for redirect chains

