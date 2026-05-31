'use client'

import { Navbar } from '@/components/navbar'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, Search, Bookmark } from 'lucide-react'
import { useState, useMemo } from 'react'

interface Article {
  id: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  image: string
  author: string
  featured: boolean
}

const ARTICLES: Article[] = [
  {
    id: 'uniswap-v4',
    title: 'Uniswap V4: Revolutionary AMM Architecture',
    excerpt: 'Exploring the latest innovations in decentralized exchange design and how Uniswap V4 changes liquidity provision forever.',
    category: 'DEX Protocol',
    date: '2024-05-15',
    readTime: '8 min read',
    image: 'https://raw.githubusercontent.com/Uniswap/brand-assets/main/Uniswap_Logo_Icon.svg',
    author: 'DeFi Research Team',
    featured: true,
  },
  {
    id: 'aave-risk',
    title: 'Analyzing AAVE Protocol Risk Management',
    excerpt: 'Deep dive into Aave\'s risk frameworks, collateral models, and how they maintain protocol security at scale.',
    category: 'Lending Protocol',
    date: '2024-05-10',
    readTime: '12 min read',
    image: 'https://raw.githubusercontent.com/aave/aave-ui/master/public/aaveLogo.svg',
    author: 'Risk Analytics',
    featured: true,
  },
  {
    id: 'nft-trends',
    title: '2024 NFT Market Trends & Predictions',
    excerpt: 'OpenSea data reveals emerging patterns in digital collectibles, gaming assets, and the future of Web3 ownership.',
    category: 'NFT Market',
    date: '2024-05-08',
    readTime: '6 min read',
    image: 'https://storage.opensea.io/files/6c8440427da1e3cdeadaf3857e6158d8.svg',
    author: 'NFT Insights',
    featured: true,
  },
  {
    id: 'stablecoin-wars',
    title: 'The Stablecoin Landscape: Maker, USDC & Beyond',
    excerpt: 'Comparing major stablecoin protocols, their mechanisms, and their role in DeFi ecosystem stability.',
    category: 'Stablecoins',
    date: '2024-05-05',
    readTime: '10 min read',
    image: 'https://raw.githubusercontent.com/makerdao/brand/master/Logo.svg',
    author: 'DeFi Economics',
    featured: false,
  },
  {
    id: 'liquid-staking',
    title: 'Liquid Staking Protocols: Maximizing ETH Rewards',
    excerpt: 'How Lido and competitors are revolutionizing Ethereum staking with liquid derivative solutions.',
    category: 'Staking',
    date: '2024-05-01',
    readTime: '9 min read',
    image: 'https://raw.githubusercontent.com/lidofinance/lido-analytics/main/logo.svg',
    author: 'Staking Analytics',
    featured: false,
  },
  {
    id: 'curve-amm',
    title: 'Curve Finance: AMM Innovation for Stablecoins',
    excerpt: 'Understanding concentrated liquidity, bonding curves, and why Curve dominates stablecoin trading volumes.',
    category: 'DEX Protocol',
    date: '2024-04-28',
    readTime: '7 min read',
    image: 'https://raw.githubusercontent.com/curvefi/curve-assets/main/logo.svg',
    author: 'Protocol Analysis',
    featured: false,
  },
  {
    id: 'compound-governance',
    title: 'Compound Governance: Community Driven Protocol Evolution',
    excerpt: 'How Compound pioneered decentralized governance and manages protocol upgrades through COMP token voting.',
    category: 'Governance',
    date: '2024-04-25',
    readTime: '11 min read',
    image: 'https://raw.githubusercontent.com/compound-finance/compound-brand/master/assets/compound-mark.svg',
    author: 'Governance Deep Dive',
    featured: false,
  },
  {
    id: 'yield-farming',
    title: 'Yield Farming Strategies with Yearn Finance',
    excerpt: 'Optimizing yield with automated vaults, strategies, and how Yearn maximizes returns across DeFi.',
    category: 'Yield',
    date: '2024-04-22',
    readTime: '8 min read',
    image: 'https://raw.githubusercontent.com/yearn/yearn-assets/master/icons/tokens/0x0bc529c00c6401aeb6b27bb619018995be67b9fe/logo-128.png',
    author: 'Yield Strategy',
    featured: false,
  },
]

const CATEGORIES = ['All', 'DEX Protocol', 'Lending Protocol', 'NFT Market', 'Stablecoins', 'Staking', 'Governance', 'Yield']

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set())

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  const featuredArticles = filteredArticles.filter(a => a.featured)
  const regularArticles = filteredArticles.filter(a => !a.featured)

  const toggleBookmark = (id: string) => {
    const newBookmarks = new Set(bookmarks)
    if (newBookmarks.has(id)) {
      newBookmarks.delete(id)
    } else {
      newBookmarks.add(id)
    }
    setBookmarks(newBookmarks)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 px-6 border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Research & Insights
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl">
            In-depth analysis of crypto projects, market trends, and DeFi innovations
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
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div>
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
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16 px-6 border-b border-border/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Featured Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <Link key={article.id} href={`/articles/${article.id}`}>
                  <div className="glass rounded-xl overflow-hidden hover:border-primary/50 transition-all group h-full hover:gold-glow cursor-pointer">
                    {/* Image */}
                    <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        width={200}
                        height={160}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                          {article.category}
                        </span>
                        <span className="text-xs text-foreground/50">{article.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-foreground/70 text-sm line-clamp-2 mb-4">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <div className="flex items-center gap-2 text-xs text-foreground/50">
                          <Calendar className="w-3 h-3" />
                          {new Date(article.date).toLocaleDateString()}
                        </div>
                        <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-foreground">Latest Articles</h2>
          <div className="space-y-4">
            {regularArticles.map((article) => (
              <Link key={article.id} href={`/articles/${article.id}`}>
                <div className="glass rounded-lg p-6 hover:border-primary/50 transition-all group hover:gold-glow cursor-pointer">
                  <div className="flex items-start justify-between gap-6">
                    {/* Logo */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 flex-shrink-0 flex items-center justify-center">
                      <Image
                        src={article.image}
                        alt={article.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                          {article.category}
                        </span>
                        <span className="text-xs text-foreground/50">{article.readTime}</span>
                        <span className="text-xs text-foreground/50">
                          {new Date(article.date).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-foreground/70 text-sm line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          toggleBookmark(article.id)
                        }}
                        className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        <Bookmark className={`w-5 h-5 ${bookmarks.has(article.id) ? 'fill-primary text-primary' : 'text-foreground/40'}`} />
                      </button>
                      <ArrowRight className="w-5 h-5 text-foreground/40 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {filteredArticles.length === 0 && (
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto glass rounded-xl p-12 text-center">
            <p className="text-foreground/60 text-lg">No articles found</p>
          </div>
        </section>
      )}
    </main>
  )
}
