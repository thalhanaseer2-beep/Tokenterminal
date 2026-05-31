'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

export function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  // Main navigation items
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Explorer' },
    { href: '/articles', label: 'Articles' },
    { href: '/sheets', label: 'Sheets' },
    { href: '/indexes', label: 'Indexes' },
  ]

  // Products dropdown items
  const productItems = [
    { href: '/projects', label: 'Explorer', description: 'Browse all crypto projects' },
    { href: '/api-docs', label: 'API', description: 'Developer documentation' },
    { href: '/integrations', label: 'Integrations', description: 'Connect your tools' },
    { href: '/studio', label: 'Studio', description: 'Custom dashboards' },
    { href: '/data-room', label: 'Data Room', description: 'Advanced analytics' },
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
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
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
                <div className="absolute top-full right-0 mt-2 w-72 glass rounded-xl border border-primary/20 p-2 z-20">
                  {productItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                      className="flex flex-col p-3 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                      <span className="text-xs text-foreground/50">{item.description}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/projects"
            className="px-6 py-2 bg-gradient-to-r from-primary to-primary/80 text-black text-sm font-bold rounded-lg gold-glow-hover transition-all hover:scale-105"
          >
            Start Exploring
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-foreground/70 hover:text-primary transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-dark border-t border-primary/20 px-6 py-4">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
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
                className="px-4 py-3 rounded-lg text-foreground/70 hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
            
            <div className="border-t border-primary/10 my-4" />
            
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold text-center rounded-lg transition-colors"
            >
              Start Exploring
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
