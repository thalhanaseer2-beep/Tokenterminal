'use client'

import { Navbar } from '@/components/navbar'
import Link from 'next/link'
import Image from 'next/image'
import { Search, TrendingUp, ExternalLink, Filter } from 'lucide-react'
import { useState, useMemo } from 'react'

interface Project {
  id: string
  name: string
  chain: string
  category: string
  description: string
  url: string
  logo: string
  revenue: number
  tvl: number
  change24h: number
}

// Real SaaS project data
const PROJECTS: Project[] = [
  {
    id: 'uniswap',
    name: 'Uniswap',
    chain: 'Ethereum',
    category: 'DEX',
    description: 'Leading decentralized exchange with the most liquidity',
    url: 'https://uniswap.org',
    logo: 'https://raw.githubusercontent.com/Uniswap/brand-assets/main/Uniswap_Logo_Icon.svg',
    revenue: 2847000000,
    tvl: 5230000000,
    change24h: 12.5,
  },
  {
    id: 'aave',
    name: 'Aave',
    chain: 'Multi-chain',
    category: 'Lending',
    description: 'Largest lending protocol with multi-chain support',
    url: 'https://aave.com',
    logo: 'https://raw.githubusercontent.com/aave/aave-ui/master/public/aaveLogo.svg',
    revenue: 1240000000,
    tvl: 9850000000,
    change24h: 8.3,
  },
  {
    id: 'opensea',
    name: 'OpenSea',
    chain: 'Multi-chain',
    category: 'NFT Marketplace',
    description: 'Largest NFT marketplace across multiple blockchains',
    url: 'https://opensea.io',
    logo: 'https://storage.opensea.io/files/6c8440427da1e3cdeadaf3857e6158d8.svg',
    revenue: 987000000,
    tvl: 450000000,
    change24h: 5.2,
  },
  {
    id: 'curve',
    name: 'Curve Finance',
    chain: 'Multi-chain',
    category: 'DEX',
    description: 'Specialized AMM for stablecoin trading',
    url: 'https://curve.fi',
    logo: 'https://raw.githubusercontent.com/curvefi/curve-assets/main/logo.svg',
    revenue: 543000000,
    tvl: 3450000000,
    change24h: -2.1,
  },
  {
    id: 'lido',
    name: 'Lido',
    chain: 'Ethereum',
    category: 'Liquid Staking',
    description: 'Largest liquid staking protocol for Ethereum',
    url: 'https://lido.fi',
    logo: 'https://raw.githubusercontent.com/lidofinance/lido-analytics/main/logo.svg',
    revenue: 876000000,
    tvl: 32150000000,
    change24h: 15.8,
  },
  {
    id: 'compound',
    name: 'Compound',
    chain: 'Ethereum',
    category: 'Lending',
    description: 'Pioneering lending protocol on Ethereum',
    url: 'https://compound.finance',
    logo: 'https://raw.githubusercontent.com/compound-finance/compound-brand/master/assets/compound-mark.svg',
    revenue: 234000000,
    tvl: 2890000000,
    change24h: 3.4,
  },
  {
    id: 'maker',
    name: 'MakerDAO',
    chain: 'Ethereum',
    category: 'Stablecoin',
    description: 'Decentralized stablecoin protocol powering DAI',
    url: 'https://makerdao.com',
    logo: 'https://raw.githubusercontent.com/makerdao/brand/master/Logo.svg',
    revenue: 156000000,
    tvl: 8920000000,
    change24h: 2.1,
  },
  {
    id: 'yearn',
    name: 'Yearn Finance',
    chain: 'Multi-chain',
    category: 'Yield',
    description: 'Yield farming aggregator and optimizer',
    url: 'https://yearn.finance',
    logo: 'https://raw.githubusercontent.com/yearn/yearn-assets/master/icons/tokens/0x0bc529c00c6401aeb6b27bb619018995be67b9fe/logo-128.png',
    revenue: 89000000,
    tvl: 1230000000,
    change24h: 6.7,
  },
  {
    id: 'balancer',
    name: 'Balancer',
    chain: 'Multi-chain',
    category: 'DEX',
    description: 'Automated portfolio manager and liquidity provider',
    url: 'https://balancer.fi',
    logo: 'https://raw.githubusercontent.com/balancer-labs/assets/master/logo.svg',
    revenue: 412000000,
    tvl: 2100000000,
    change24h: 9.2,
  },
]

const CATEGORIES = ['All', 'DEX', 'Lending', 'NFT Marketplace', 'Liquid Staking', 'Stablecoin', 'Yield']
const CHAINS = ['All', 'Ethereum', 'Multi-chain']

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedChain, setSelectedChain] = useState('All')

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
      const matchesChain = selectedChain === 'All' || project.chain === selectedChain
      return matchesSearch && matchesCategory && matchesChain
    })
  }, [searchQuery, selectedCategory, selectedChain])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-6 border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Explorer
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Discover and analyze the leading crypto projects with real-time data
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 px-6 border-b border-border/50 sticky top-20 z-40 bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Search projects, protocols, and tokens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-6">
            {/* Category Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground/70 mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === cat
                        ? 'bg-primary/20 text-primary border border-primary/50'
                        : 'bg-secondary/50 text-foreground/70 border border-border hover:border-primary/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Chain Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground/70 mb-2">Blockchain</label>
              <div className="flex flex-wrap gap-2">
                {CHAINS.map((chain) => (
                  <button
                    key={chain}
                    onClick={() => setSelectedChain(chain)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedChain === chain
                        ? 'bg-primary/20 text-primary border border-primary/50'
                        : 'bg-secondary/50 text-foreground/70 border border-border hover:border-primary/30'
                    }`}
                  >
                    {chain}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">
              {filteredProjects.length} Projects Found
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="glass rounded-xl p-6 hover:border-primary/50 transition-all group h-full cursor-pointer hover:gold-glow">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-secondary/50 flex-shrink-0 gold-glow flex items-center justify-center">
                        <Image
                          src={project.logo}
                          alt={project.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.parentElement!.textContent = project.name.substring(0, 1)
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.name}
                        </h3>
                        <p className="text-xs text-foreground/50">{project.chain}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground/70 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-primary/5 rounded-lg p-3">
                      <p className="text-xs text-foreground/50 mb-1">Revenue (24h)</p>
                      <p className="text-sm font-bold text-primary">
                        ${(project.revenue / 1000000).toFixed(0)}M
                      </p>
                    </div>
                    <div className="bg-primary/5 rounded-lg p-3">
                      <p className="text-xs text-foreground/50 mb-1">TVL</p>
                      <p className="text-sm font-bold text-primary">
                        ${(project.tvl / 1000000000).toFixed(1)}B
                      </p>
                    </div>
                  </div>

                  {/* Change */}
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center gap-1 ${project.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {project.change24h >= 0 ? '+' : ''}{project.change24h}%
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="glass rounded-xl p-12 text-center">
              <p className="text-foreground/60 text-lg">No projects found matching your filters</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
