'use client'

import { Navbar } from '@/components/navbar'
import { Download, Filter, Search, ArrowUpDown } from 'lucide-react'
import { useState, useMemo } from 'react'
import Link from 'next/link'

interface ProjectData {
  id: string
  name: string
  chain: string
  tvl: number
  revenue: number
  users: number
  transactions: number
  avgFee: number
  volume24h: number
}

const SHEET_DATA: ProjectData[] = [
  { id: 'uniswap', name: 'Uniswap', chain: 'Ethereum', tvl: 5230000000, revenue: 2847000000, users: 5200000, transactions: 45000000, avgFee: 0.0025, volume24h: 1850000000 },
  { id: 'aave', name: 'Aave', chain: 'Multi-chain', tvl: 9850000000, revenue: 1240000000, users: 2100000, transactions: 12000000, avgFee: 0.0001, volume24h: 4200000000 },
  { id: 'opensea', name: 'OpenSea', chain: 'Multi-chain', tvl: 450000000, revenue: 987000000, users: 1800000, transactions: 8500000, avgFee: 0.0225, volume24h: 245000000 },
  { id: 'curve', name: 'Curve Finance', chain: 'Multi-chain', tvl: 3450000000, revenue: 543000000, users: 890000, transactions: 5200000, avgFee: 0.0004, volume24h: 12450000000 },
  { id: 'lido', name: 'Lido', chain: 'Ethereum', tvl: 32150000000, revenue: 876000000, users: 4100000, transactions: 28000000, avgFee: 0.001, volume24h: 2100000000 },
  { id: 'compound', name: 'Compound', chain: 'Ethereum', tvl: 2890000000, revenue: 234000000, users: 450000, transactions: 2100000, avgFee: 0.0008, volume24h: 567000000 },
  { id: 'maker', name: 'MakerDAO', chain: 'Ethereum', tvl: 8920000000, revenue: 156000000, users: 780000, transactions: 3450000, avgFee: 0.0002, volume24h: 890000000 },
  { id: 'yearn', name: 'Yearn Finance', chain: 'Multi-chain', tvl: 1230000000, revenue: 89000000, users: 320000, transactions: 1200000, avgFee: 0.002, volume24h: 234000000 },
]

const SHEETS = [
  { id: 'defi', name: 'DeFi Analytics', description: 'TVL, volumes, and revenue across DeFi protocols', projects: SHEET_DATA.filter(p => ['uniswap', 'aave', 'curve', 'lido', 'compound', 'maker', 'yearn'].includes(p.id)) },
  { id: 'nft', name: 'NFT Market Data', description: 'NFT collections, volumes, and trading metrics', projects: [SHEET_DATA[2]] },
  { id: 'all', name: 'All Projects', description: 'Complete dataset of all tracked projects', projects: SHEET_DATA },
]

export default function SheetsPage() {
  const [selectedSheet, setSelectedSheet] = useState('defi')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortKey, setSortKey] = useState<keyof ProjectData>('tvl')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const sheet = SHEETS.find(s => s.id === selectedSheet) || SHEETS[0]

  const filteredData = useMemo(() => {
    let data = sheet.projects.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    data.sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'desc' ? bVal - aVal : aVal - bVal
      }
      return 0
    })

    return data
  }, [sheet.projects, searchQuery, sortKey, sortOrder])

  const handleSort = (key: keyof ProjectData) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')
    } else {
      setSortKey(key)
      setSortOrder('desc')
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="py-16 px-6 border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Data Sheets
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Export and analyze project data in spreadsheet format
          </p>
        </div>
      </section>

      {/* Sheet Selector */}
      <section className="py-8 px-6 border-b border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full md:w-auto space-y-2">
              <label className="block text-sm font-medium text-foreground/70">Select Sheet</label>
              <div className="flex gap-2">
                {SHEETS.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSheet(s.id)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedSheet === s.id
                        ? 'bg-primary/20 text-primary border border-primary/50'
                        : 'bg-secondary/50 text-foreground/70 border border-border hover:border-primary/30'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <button className="px-6 py-2 bg-primary/20 text-primary border border-primary/50 rounded-lg hover:bg-primary/30 transition-all flex items-center gap-2 font-medium">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-6 px-6 border-b border-border/50 sticky top-20 z-40 bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Data Table */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Project</th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold text-foreground/70 cursor-pointer hover:text-primary transition-colors group"
                      onClick={() => handleSort('tvl')}
                    >
                      <div className="flex items-center gap-2">
                        TVL
                        <ArrowUpDown className="w-4 h-4 opacity-0 group-hover:opacity-100" />
                      </div>
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold text-foreground/70 cursor-pointer hover:text-primary transition-colors group"
                      onClick={() => handleSort('revenue')}
                    >
                      <div className="flex items-center gap-2">
                        24h Revenue
                        <ArrowUpDown className="w-4 h-4 opacity-0 group-hover:opacity-100" />
                      </div>
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold text-foreground/70 cursor-pointer hover:text-primary transition-colors group"
                      onClick={() => handleSort('users')}
                    >
                      <div className="flex items-center gap-2">
                        Users
                        <ArrowUpDown className="w-4 h-4 opacity-0 group-hover:opacity-100" />
                      </div>
                    </th>
                    <th
                      className="px-6 py-4 text-left text-sm font-semibold text-foreground/70 cursor-pointer hover:text-primary transition-colors group"
                      onClick={() => handleSort('volume24h')}
                    >
                      <div className="flex items-center gap-2">
                        24h Volume
                        <ArrowUpDown className="w-4 h-4 opacity-0 group-hover:opacity-100" />
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Avg Fee</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Transactions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((project, idx) => (
                    <tr key={project.id} className="border-b border-border/50 hover:bg-primary/5 transition-colors group">
                      <td className="px-6 py-4">
                        <Link href={`/projects/${project.id}`} className="text-primary hover:text-primary/80 font-medium transition-colors">
                          {project.name}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-foreground/70">${(project.tvl / 1000000000).toFixed(2)}B</td>
                      <td className="px-6 py-4 text-foreground/70">${(project.revenue / 1000000).toFixed(1)}M</td>
                      <td className="px-6 py-4 text-foreground/70">{(project.users / 1000000).toFixed(1)}M</td>
                      <td className="px-6 py-4 text-foreground/70">${(project.volume24h / 1000000000).toFixed(2)}B</td>
                      <td className="px-6 py-4 text-foreground/70">{(project.avgFee * 100).toFixed(2)}%</td>
                      <td className="px-6 py-4 text-foreground/70">{(project.transactions / 1000000).toFixed(1)}M</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredData.length === 0 && (
            <div className="glass rounded-xl p-12 text-center">
              <p className="text-foreground/60">No data found</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
