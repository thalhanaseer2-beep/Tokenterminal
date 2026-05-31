'use client'

import { Navbar } from '@/components/navbar'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Search, Filter } from 'lucide-react'

interface Project {
  id: string
  name: string
  description: string
  url: string
  category: string
  chain: string
  logo: string
  revenue: number
  fees: number
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedChain, setSelectedChain] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const supabase = createClient()

  const chains = ['Ethereum', 'Solana', 'Polygon', 'Arbitrum', 'Optimism', 'Base']
  const categories = ['DeFi', 'NFT', 'Gaming', 'Layer2', 'Infrastructure', 'Token']

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        let query = supabase
          .from('projects')
          .select('*')
          .eq('approved', true)

        if (selectedChain !== 'all') {
          query = query.eq('chain', selectedChain)
        }
        if (selectedCategory !== 'all') {
          query = query.eq('category', selectedCategory)
        }

        const { data, error } = await query

        if (error) throw error
        
        let filtered = data || []
        if (searchTerm) {
          filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
          )
        }

        setProjects(filtered)
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [supabase, selectedChain, selectedCategory, searchTerm])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Crypto Projects
          </h1>
          <p className="text-foreground/60">Browse all verified crypto projects and their metrics</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="glass rounded-lg px-4 py-3 flex items-center gap-3">
            <Search className="w-5 h-5 text-primary/60" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-foreground/40"
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Chain Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">Blockchain</label>
              <select
                value={selectedChain}
                onChange={(e) => setSelectedChain(e.target.value)}
                className="w-full glass rounded-lg px-4 py-2 bg-transparent text-foreground outline-none focus:border-primary/50"
              >
                <option value="all" className="bg-card text-foreground">All Chains</option>
                {chains.map(chain => (
                  <option key={chain} value={chain} className="bg-card text-foreground">{chain}</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full glass rounded-lg px-4 py-2 bg-transparent text-foreground outline-none focus:border-primary/50"
              >
                <option value="all" className="bg-card text-foreground">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-card text-foreground">{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass rounded-xl h-64 animate-pulse" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-6 hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary group-hover:text-primary/80 transition-colors mb-1">
                      {project.name}
                    </h3>
                    <div className="flex gap-2 mb-3">
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                        {project.chain}
                      </span>
                      <span className="text-xs px-2 py-1 bg-secondary text-foreground/70 rounded">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-foreground/70 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Revenue:</span>
                    <span className="text-primary font-medium">${project.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Fees:</span>
                    <span className="text-primary font-medium">${project.fees.toLocaleString()}</span>
                  </div>
                </div>

                <button className="w-full mt-4 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-medium group-hover:gold-glow">
                  Visit Project →
                </button>
              </a>
            ))}
          </div>
        ) : (
          <div className="glass rounded-xl p-12 text-center">
            <p className="text-foreground/60 text-lg">No projects found matching your filters</p>
          </div>
        )}
      </div>
    </main>
  )
}
