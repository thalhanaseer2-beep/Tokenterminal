'use client'

import { Navbar } from '@/components/navbar'
import { TrendingUp, TrendingDown, BarChart3, PieChart, Activity } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPie, Pie, Cell } from 'recharts'

// Mock data for indexes
const indexData = [
  { name: 'Jan', defi: 4000, nft: 2400, l2: 1800 },
  { name: 'Feb', defi: 3500, nft: 2800, l2: 2000 },
  { name: 'Mar', defi: 5000, nft: 3200, l2: 2500 },
  { name: 'Apr', defi: 4800, nft: 3000, l2: 2800 },
  { name: 'May', defi: 6000, nft: 3500, l2: 3200 },
  { name: 'Jun', defi: 5500, nft: 3800, l2: 3500 },
  { name: 'Jul', defi: 7000, nft: 4200, l2: 4000 },
]

const sectorDistribution = [
  { name: 'DeFi', value: 45, color: '#FFD700' },
  { name: 'L2/Scaling', value: 25, color: '#C9A227' },
  { name: 'NFT/Gaming', value: 15, color: '#f5a623' },
  { name: 'Infrastructure', value: 10, color: '#a67c00' },
  { name: 'Other', value: 5, color: '#8b6600' },
]

const indexes = [
  {
    name: 'TT DeFi Index',
    description: 'Tracks top DeFi protocols by revenue',
    value: 12450.32,
    change: 5.67,
    icon: BarChart3,
  },
  {
    name: 'TT L2 Index',
    description: 'Layer 2 scaling solutions performance',
    value: 8234.18,
    change: 12.34,
    icon: Activity,
  },
  {
    name: 'TT NFT Index',
    description: 'NFT marketplace and gaming protocols',
    value: 3456.89,
    change: -3.21,
    icon: PieChart,
  },
]

export default function IndexesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Crypto Indexes
            </span>
          </h1>
          <p className="text-foreground/60">
            Track sector performance with our curated index benchmarks
          </p>
        </div>

        {/* Index Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {indexes.map((index) => {
            const Icon = index.icon
            return (
              <div key={index.name} className="glass rounded-2xl p-6 hover:border-primary/30 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                    index.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {index.change >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {Math.abs(index.change).toFixed(2)}%
                  </span>
                </div>
                
                <h3 className="text-lg font-bold mb-1">{index.name}</h3>
                <p className="text-sm text-foreground/60 mb-4">{index.description}</p>
                
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  ${index.value.toLocaleString()}
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-6">Index Performance</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={indexData}>
                  <defs>
                    <linearGradient id="defiGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="l2Gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C9A227" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#C9A227" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="nftGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f5a623" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f5a623" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0a0a0a', 
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="defi" 
                    stroke="#FFD700" 
                    fillOpacity={1} 
                    fill="url(#defiGradient)" 
                    name="DeFi"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="l2" 
                    stroke="#C9A227" 
                    fillOpacity={1} 
                    fill="url(#l2Gradient)" 
                    name="L2"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="nft" 
                    stroke="#f5a623" 
                    fillOpacity={1} 
                    fill="url(#nftGradient)" 
                    name="NFT"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sector Distribution */}
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-6">Sector Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPie>
                  <Pie
                    data={sectorDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sectorDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0a0a0a', 
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                  />
                </RechartsPie>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div className="space-y-2 mt-4">
              {sectorDistribution.map((sector) => (
                <div key={sector.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: sector.color }}
                    />
                    <span className="text-foreground/70">{sector.name}</span>
                  </div>
                  <span className="font-medium">{sector.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Methodology Section */}
        <div className="mt-12 glass rounded-2xl p-8">
          <h3 className="text-xl font-bold mb-4">Index Methodology</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-foreground/70">
            <div>
              <h4 className="font-medium text-foreground mb-2">Selection Criteria</h4>
              <p>Projects are selected based on sustained revenue generation, protocol security, and market presence.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Weighting</h4>
              <p>Index components are weighted by trailing 30-day revenue, with a maximum weight cap of 25%.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Rebalancing</h4>
              <p>Indexes are rebalanced monthly to reflect the latest on-chain data and market conditions.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
