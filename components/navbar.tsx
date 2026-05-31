'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'
import { ChevronDown, Menu, X, Shield } from 'lucide-react'

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }
    getUser()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const isActive = (path: string) => pathname === path

  // Public navigation items (always visible)
  const publicNavItems = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Explorer' },
    { href: '/articles', label: 'Articles' },
    { href: '/sheets', label: 'Sheets' },
    { href: '/indexes', label: 'Indexes' },
  ]

  // Products dropdown items
  const productItems = [
    { href: '/projects', label: 'Explorer', description: 'Browse all projects' },
    { href: '/api-docs', label: 'API', description: 'Developer documentation' },
    { href: '/integrations', label: 'Integrations', description: 'Connect your tools' },
    { href: '/studio', label: 'Studio', description: 'Custom dashboards', restricted: true },
    { href: '/data-room', label: 'Data Room', description: 'Premium analytics', restricted: true },
  ]

  return (
    <nav className="sticky top-0 z-50 glass-dark border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden gold-glow">
            <Image
              src="/logo.jpg"
              alt="TokenTerminal Logo"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            TokenTerminal
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {publicNavItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`text-sm font-medium transition-colors ${
                isActive(item.href) 
                  ? 'text-primary' 
                  : 'text-foreground/70 hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Products Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center gap-1 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              Products
              <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {productsOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setProductsOpen(false)}
                />
                <div className="absolute top-full left-0 mt-2 w-64 glass rounded-xl border border-primary/20 p-2 z-20">
                  {productItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                      className="flex flex-col p-3 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{item.label}</span>
                        {item.restricted && (
                          <span className="text-[10px] px-1.5 py-0.5 bg-primary/20 text-primary rounded-full">
                            Pro
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-foreground/50">{item.description}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Auth Section */}
        <div className="flex items-center gap-4">
          {loading ? (
            <div className="w-24 h-10 bg-muted/30 rounded-lg animate-pulse" />
          ) : user ? (
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/dashboard"
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive('/dashboard')
                    ? 'bg-primary/20 text-primary'
                    : 'text-foreground/70 hover:text-primary hover:bg-primary/10'
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/admin"
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                  isActive('/admin')
                    ? 'bg-primary/20 text-primary'
                    : 'text-foreground/70 hover:text-primary hover:bg-primary/10'
                }`}
              >
                <Shield className="w-4 h-4" />
                Admin
              </Link>
              <Link
                href="/submit"
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
              >
                Submit
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium bg-secondary/50 text-foreground/70 hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                Login
              </Link>
              <Link
                href="/auth/sign-up"
                className="px-5 py-2 bg-gradient-to-r from-primary to-primary/80 text-black text-sm font-bold rounded-lg gold-glow-hover transition-all"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground/70 hover:text-primary transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-dark border-t border-primary/20 px-6 py-4">
          <div className="flex flex-col gap-2">
            {publicNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-primary/20 text-primary'
                    : 'text-foreground/70 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="border-t border-primary/10 my-2" />
            
            {productItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-lg text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <span>{item.label}</span>
                {item.restricted && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-primary/20 text-primary rounded-full">
                    Pro
                  </span>
                )}
              </Link>
            ))}
            
            <div className="border-t border-primary/10 my-2" />
            
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/submit"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  Submit Project
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileMenuOpen(false)
                  }}
                  className="px-4 py-3 rounded-lg text-left text-destructive hover:bg-destructive/10 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/auth/sign-up"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-black font-bold text-center transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
