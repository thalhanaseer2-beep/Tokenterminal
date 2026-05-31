'use client'

import { Navbar } from '@/components/navbar'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const generateChartData = () => {
  const data = []
  for (let i = 0; i < 30; i++) {
    data.push({
      day: `Day ${i + 1}`,
      revenue: Math.floor(Math.random() * 500000) + 100000,
      fees: Math.floor(Math.random() * 50000) + 10000,
      volume: Math.floor(Math.random() * 2000000) + 500000,
    })
  }
  return data
}

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '1y'>('30d')
  const [chartData, setChartData] = useState(generateChartData())
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        window.location.href = '/auth/login'
      } else {
        setUser(user)
      }
      setLoading(false)
    }
    getUser()
  }, [supabase.auth])

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="glass rounded-xl h-96 animate-pulse" />
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-foreground/60">Real-time crypto analytics and market data</p>
        </div>

        {/* Timeframe Selector */}
        <div className="flex gap-3 mb-8">
          {(['7d', '30d', '1y'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeframe === tf
                  ? 'bg-primary text-black gold-glow'
                  : 'glass hover:border-primary/50'
              }`}
            >
              {tf === '7d' ? '7 Days' : tf === '30d' ? '30 Days' : '1 Year'}
            </button>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Revenue Chart */}
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-primary">Revenue</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,215,0,0.1)" />
                <XAxis dataKey="day" stroke="rgba(245,245,245,0.5)" />
                <YAxis stroke="rgba(245,245,245,0.5)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,215,0,0.3)' }}
                  labelStyle={{ color: '#FFD700' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#FFD700" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Volume Chart */}
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-primary">Trading Volume</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9A227" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#C9A227" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,215,0,0.1)" />
                <XAxis dataKey="day" stroke="rgba(245,245,245,0.5)" />
                <YAxis stroke="rgba(245,245,245,0.5)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,215,0,0.3)' }}
                  labelStyle={{ color: '#FFD700' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#C9A227" 
                  fillOpacity={1} 
                  fill="url(#colorVolume)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fees and Revenue Comparison */}
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 text-primary">Fees vs Revenue</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,215,0,0.1)" />
              <XAxis dataKey="day" stroke="rgba(245,245,245,0.5)" />
              <YAxis stroke="rgba(245,245,245,0.5)" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,215,0,0.3)' }}
                labelStyle={{ color: '#FFD700' }}
              />
              <Legend />
              <Bar dataKey="revenue" fill="#FFD700" radius={[8, 8, 0, 0]} />
              <Bar dataKey="fees" fill="#C9A227" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  )
}
