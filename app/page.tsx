'use client'

import { Navbar } from '@/components/navbar'
import Link from 'next/link'
import Image from 'next/image'
import { BarChart3, TrendingUp, Zap, Database, Clock, Star, ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Project {
  id: string
  name: string
  chain: string
  category: string
  description: string
  url: string
  revenue: number
  fees: number
  change_percent: number
  created_at: string
}

export default function Home() {
  const [trendingProjects, setTrendingProjects] = useState<Project[]>([])
  const [recentProjects, setRecentProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set())
  const supabase = createClient()

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Fetch trending projects (by revenue)
        const { data: trending } = await supabase
          .from('projects')
          .select('*')
          .eq('approved', true)
          .order('revenue', { ascending: false })
          .limit(5)

        // Fetch recently approved projects
        const { data: recent } = await supabase
          .from('projects')
          .select('*')
          .eq('approved', true)
          .order('created_at', { ascending: false })
          .limit(4)

        setTrendingProjects(trending || [])
        setRecentProjects(recent || [])

        // Load bookmarks from localStorage
        const saved = localStorage.getItem('bookmarked_projects')
        if (saved) setBookmarked(new Set(JSON.parse(saved)))
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [supabase])

  const toggleBookmark = (id: string) => {
    const newBookmarks = new Set(bookmarked)
    if (newBookmarks.has(id)) {
      newBookmarks.delete(id)
    } else {
      newBookmarks.add(id)
    }
    setBookmarked(newBookmarks)
    localStorage.setItem('bookmarked_projects', JSON.stringify([...newBookmarks]))
  }

  const stats = [
    { label: 'Total Projects', value: '2,847+', icon: '📊' },
    { label: 'Total Chains', value: '15+', icon: '⛓️' },
    { label: 'Volume Tracked', value: '$2.3B+', icon: '📈' },
    { label: 'Active Users', value: '48K+', icon: '👥' },
  ]

  const products = [
    {
      title: 'Explorer',
      description: 'Browse and analyze crypto projects in real-time',
      icon: <BarChart3 className="w-6 h-6" />,
      href: '/projects',
    },
    {
      title: 'API',
      description: 'Access comprehensive blockchain data programmatically',
      icon: <Zap className="w-6 h-6" />,
      href: '/api-docs',
    },
    {
      title: 'Data Room',
      description: 'Collaborate on financial analysis and research',
      icon: <Database className="w-6 h-6" />,
      href: '/data-room',
    },
    {
      title: 'Studio',
      description: 'Create custom dashboards and visualizations',
      icon: <TrendingUp className="w-6 h-6" />,
      href: '/studio',
    },
    {
      title: 'Sheets',
      description: 'Integrate data directly into your spreadsheets',
      icon: <BarChart3 className="w-6 h-6" />,
      href: '/sheets',
    },
    {
      title: 'Intelligence',
      description: 'AI-powered insights and market analysis',
      icon: <Zap className="w-6 h-6" />,
      href: '/indexes',
    },
  ]

  const ecosystems = [
    { name: 'Ethereum', color: '#627EEA' },
    { name: 'Solana', color: '#9945FF' },
    { name: 'Polygon', color: '#8247E5' },
    { name: 'Arbitrum', color: '#28A0F0' },
    { name: 'Optimism', color: '#FF0420' },
    { name: 'Base', color: '#0052FF' },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section with 3D Logo Background */}
      <section className="relative overflow-hidden py-24 px-6">
        {/* Background Logo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
          <Image
            src="/logo.jpg"
            alt="Background"
            width={800}
            height={800}
            className="w-[800px] h-[800px] object-cover blur-sm"
          />
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 rounded-2xl overflow-hidden gold-glow animate-float">
                <Image
                  src="/logo.jpg"
                  alt="TokenTerminal"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-gradient">
              The Financial Data Layer for Crypto
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8">
              Real-time analytics, revenue tracking, and blockchain insights. Everything you need to understand the crypto economy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/projects"
                className="px-8 py-4 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl gold-glow-hover transition-all hover:scale-105 animate-shimmer"
              >
                Explore Data
              </Link>
              <Link
                href="/submit"
                className="px-8 py-4 border-2 border-primary/50 text-primary font-bold rounded-xl hover:border-primary hover:bg-primary/5 transition-all glass"
              >
                List Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 border-t border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass rounded-xl p-6 text-center hover:border-primary/50 transition-all group hover:gold-glow"
              >
                <div className="text-3xl md:text-4xl mb-3 group-hover:scale-110 transition-transform">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-foreground/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Data & Ecosystem Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Trusted Data & Ecosystem
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Built using public blockchain data sources. Inspired by leading crypto analytics platforms.
            </p>
          </div>
          
          {/* Ecosystem Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {ecosystems.map((eco) => (
              <div
                key={eco.name}
                className="glass px-6 py-3 rounded-full flex items-center gap-2 hover:border-primary/50 transition-all group"
              >
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: eco.color }}
                />
                <span className="text-foreground/80 group-hover:text-primary transition-colors font-medium">
                  {eco.name}
                </span>
              </div>
            ))}
          </div>
          
          {/* Data Sources Info */}
          <div className="glass rounded-2xl p-8 text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Database className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold text-primary">Transparent Data Sources</h3>
            </div>
            <p className="text-foreground/70 mb-6">
              We aggregate data from public blockchain explorers, on-chain analytics, and verified project submissions. 
              Our platform provides independent analysis without claiming official partnerships.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                On-Chain Data
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                Public APIs
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                Verified Submissions
              </span>
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                Community Reports
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Our Products
          </h2>
          <p className="text-center text-foreground/60 mb-16 max-w-2xl mx-auto">
            Comprehensive tools designed for crypto analytics and data analysis
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <Link
                key={idx}
                href={product.href}
                className="glass rounded-xl p-8 hover:border-primary/50 transition-all group cursor-pointer hover:gold-glow"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                <p className="text-foreground/70">{product.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Approved Projects */}
      <section className="py-20 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent flex items-center gap-3">
                <Clock className="w-8 h-8 text-primary" />
                Recently Approved
              </h2>
              <p className="text-foreground/60">Fresh projects added to our platform</p>
            </div>
            <Link
              href="/projects"
              className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              View All <ExternalLink className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="glass rounded-xl h-48 animate-pulse" />
              ))}
            </div>
          ) : recentProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="glass rounded-xl p-6 hover:border-primary/50 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-primary group-hover:text-primary/80 transition-colors">
                        {project.name}
                      </h3>
                      <div className="flex gap-2 mt-2">
                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                          {project.chain}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleBookmark(project.id)}
                      className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      {bookmarked.has(project.id) ? (
                        <BookmarkCheck className="w-5 h-5 text-primary" />
                      ) : (
                        <Bookmark className="w-5 h-5 text-foreground/40" />
                      )}
                    </button>
                  </div>
                  <p className="text-foreground/60 text-sm line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-primary text-sm hover:text-primary/80 transition-colors flex items-center gap-1"
                  >
                    View Details <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass rounded-xl p-12 text-center">
              <p className="text-foreground/60">No recent projects yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Trending Projects Table */}
      <section className="py-20 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent flex items-center gap-3">
                <Star className="w-8 h-8 text-primary" />
                Trending Projects
              </h2>
              <p className="text-foreground/60">Top performing projects by revenue</p>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass rounded-lg h-16 animate-pulse" />
              ))}
            </div>
          ) : trendingProjects.length > 0 ? (
            <div className="glass rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">#</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Project</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Chain</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Revenue</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Fees</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Change</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {trendingProjects.map((project, idx) => (
                      <tr key={project.id} className="border-b border-border/50 hover:bg-primary/5 transition-colors group">
                        <td className="px-6 py-4 text-foreground/50">{idx + 1}</td>
                        <td className="px-6 py-4 font-medium text-primary">{project.name}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                            {project.chain}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-foreground/70">${project.revenue.toLocaleString()}</td>
                        <td className="px-6 py-4 text-foreground/70">${project.fees.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className={project.change_percent >= 0 ? 'text-green-400' : 'text-red-400'}>
                            {project.change_percent >= 0 ? '+' : ''}{project.change_percent}%
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <Link
                            href={`/projects/${project.id}`}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-primary hover:text-primary/80"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="glass rounded-xl p-12 text-center">
              <p className="text-foreground/60">No approved projects yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="TokenTerminal"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                TokenTerminal
              </span>
            </div>
            <p className="text-foreground/60 text-center">
              © 2024 TokenTerminal. The Financial Data Layer for Crypto.
            </p>
            <div className="flex gap-4">
              <Link href="/api-docs" className="text-foreground/60 hover:text-primary transition-colors">API</Link>
              <Link href="/articles" className="text-foreground/60 hover:text-primary transition-colors">Articles</Link>
              <Link href="/projects" className="text-foreground/60 hover:text-primary transition-colors">Projects</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
