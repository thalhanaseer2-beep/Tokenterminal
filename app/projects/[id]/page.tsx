'use client'

import { Navbar } from '@/components/navbar'
import { useEffect, useState, use } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  ExternalLink, Globe, ArrowLeft, TrendingUp, TrendingDown,
  DollarSign, Activity, Users, BarChart3, Bookmark, BookmarkCheck,
  Share2, Twitter, MessageCircle
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, LineChart, Line
} from 'recharts'

interface Project {
  id: string
  name: string
  description: string
  url: string
  category: string
  chain: string
  logo: string
  approved: boolean
  revenue: number
  fees: number
  volume: number
  change_percent: number
  created_at: string
}

// Generate dummy analytics data (API-ready structure)
const generateChartData = (days: number) => {
  const data = []
  const baseValue = Math.random() * 1000000 + 100000
  for (let i = days; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const variance = (Math.random() - 0.5) * 0.2
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      tvl: Math.round(baseValue * (1 + variance)),
      volume: Math.round(baseValue * 0.1 * (1 + variance)),
      activity: Math.round(Math.random() * 10000 + 1000),
      revenue: Math.round(baseValue * 0.05 * (1 + variance)),
      fees: Math.round(baseValue * 0.02 * (1 + variance)),
    })
  }
  return data
}

export default function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d')
  const [bookmarked, setBookmarked] = useState(false)
  const [chartData, setChartData] = useState<any[]>([])
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('id', resolvedParams.id)
          .single()

        if (error) throw error
        if (!data || !data.approved) {
          router.push('/projects')
          return
        }
        setProject(data)
        
        // Check if bookmarked
        const saved = localStorage.getItem('bookmarked_projects')
        if (saved) {
          const bookmarks = JSON.parse(saved)
          setBookmarked(bookmarks.includes(resolvedParams.id))
        }
      } catch (error) {
        console.error('Error fetching project:', error)
        router.push('/projects')
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [resolvedParams.id, supabase, router])

  useEffect(() => {
    const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 90
    setChartData(generateChartData(days))
  }, [timeframe])

  const toggleBookmark = () => {
    const saved = localStorage.getItem('bookmarked_projects')
    const bookmarks = saved ? JSON.parse(saved) : []
    
    if (bookmarked) {
      const updated = bookmarks.filter((id: string) => id !== resolvedParams.id)
      localStorage.setItem('bookmarked_projects', JSON.stringify(updated))
    } else {
      bookmarks.push(resolvedParams.id)
      localStorage.setItem('bookmarked_projects', JSON.stringify(bookmarks))
    }
    setBookmarked(!bookmarked)
  }

  const shareProject = () => {
    if (navigator.share) {
      navigator.share({
        title: project?.name,
        text: project?.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="glass rounded-xl h-96 animate-pulse" />
        </div>
      </main>
    )
  }

  if (!project) return null

  const metrics = [
    { label: 'Total Revenue', value: `$${project.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-primary' },
    { label: 'Total Fees', value: `$${project.fees.toLocaleString()}`, icon: BarChart3, color: 'text-blue-400' },
    { label: 'Volume', value: `$${project.volume.toLocaleString()}`, icon: Activity, color: 'text-purple-400' },
    { label: 'Change', value: `${project.change_percent >= 0 ? '+' : ''}${project.change_percent}%`, icon: project.change_percent >= 0 ? TrendingUp : TrendingDown, color: project.change_percent >= 0 ? 'text-green-400' : 'text-red-400' },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="glass rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {project.name}
                </h1>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {project.chain}
                  </span>
                  <span className="px-3 py-1 bg-secondary text-foreground/70 rounded-full text-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              <p className="text-foreground/70 text-lg mb-6 max-w-3xl">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-lg gold-glow-hover transition-all"
                >
                  <Globe className="w-5 h-5" />
                  Visit Website
                </a>
                <button
                  onClick={toggleBookmark}
                  className={`inline-flex items-center gap-2 px-6 py-3 border-2 rounded-lg font-medium transition-all ${
                    bookmarked
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-primary/50 text-primary hover:border-primary'
                  }`}
                >
                  {bookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                  {bookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
                <button
                  onClick={shareProject}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary/50 text-primary rounded-lg hover:border-primary transition-all"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, idx) => (
            <div key={idx} className="glass rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <metric.icon className={`w-5 h-5 ${metric.color}`} />
                <span className="text-foreground/60 text-sm">{metric.label}</span>
              </div>
              <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Analytics Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-primary">Analytics</h2>
            <div className="flex gap-2">
              {(['7d', '30d', '90d'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    timeframe === tf
                      ? 'bg-primary text-black'
                      : 'glass text-foreground/70 hover:text-primary'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* TVL Chart */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Total Value Locked (TVL)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="tvlGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                    <XAxis dataKey="date" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                      labelStyle={{ color: '#FFD700' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'TVL']}
                    />
                    <Area type="monotone" dataKey="tvl" stroke="#FFD700" fill="url(#tvlGradient)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Volume Chart */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Daily Volume</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                    <XAxis dataKey="date" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                      labelStyle={{ color: '#FFD700' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Volume']}
                    />
                    <Bar dataKey="volume" fill="#C9A227" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Activity Chart */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Daily Active Users</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                    <XAxis dataKey="date" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                      labelStyle={{ color: '#FFD700' }}
                      formatter={(value: number) => [value.toLocaleString(), 'Users']}
                    />
                    <Line type="monotone" dataKey="activity" stroke="#9945FF" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Revenue vs Fees Chart */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Revenue vs Fees</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="feesGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                    <XAxis dataKey="date" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                      labelStyle={{ color: '#FFD700' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`]}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#22c55e" fill="url(#revenueGradient)" strokeWidth={2} />
                    <Area type="monotone" dataKey="fees" stroke="#3b82f6" fill="url(#feesGradient)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links Placeholder */}
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold text-primary mb-4">Social Links</h2>
          <div className="flex flex-wrap gap-4">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-lg text-foreground/70 hover:text-primary transition-colors"
            >
              <Globe className="w-5 h-5" />
              Website
            </a>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-lg text-foreground/70 hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
              Twitter
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-lg text-foreground/70 hover:text-primary transition-colors">
              <MessageCircle className="w-5 h-5" />
              Discord
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-lg text-foreground/70 hover:text-primary transition-colors">
              <ExternalLink className="w-5 h-5" />
              Documentation
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
