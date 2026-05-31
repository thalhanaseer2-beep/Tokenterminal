'use client'

import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'
import { Table, Download, Filter, ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react'

interface Project {
  id: string
  name: string
  chain: string
  category: string
  revenue: number
  fees: number
  volume: number
  change_percent: number
}

export default function SheetsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [sortField, setSortField] = useState<keyof Project>('revenue')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [selectedChain, setSelectedChain] = useState('all')
  const supabase = createClient()

  const chains = ['all', 'Ethereum', 'Solana', 'Polygon', 'Arbitrum', 'Avalanche', 'BSC']

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('approved', true)
      .order('revenue', { ascending: false })

    if (!error && data) {
      setProjects(data)
    }
    setLoading(false)
  }

  const handleSort = (field: keyof Project) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const filteredAndSortedProjects = projects
    .filter(p => selectedChain === 'all' || p.chain === selectedChain)
    .sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
      }
      return sortDirection === 'asc' 
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal))
    })

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`
    return `$${num.toFixed(2)}`
  }

  const SortHeader = ({ field, label }: { field: keyof Project; label: string }) => (
    <th 
      className="px-4 py-3 text-left cursor-pointer hover:bg-primary/5 transition-colors"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-2 text-xs font-medium text-foreground/60 uppercase tracking-wider">
        {label}
        <ArrowUpDown className={`w-3 h-3 ${sortField === field ? 'text-primary' : ''}`} />
      </div>
    </th>
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Data Sheets
              </span>
            </h1>
            <p className="text-foreground/60">
              Comprehensive data tables for all tracked protocols
            </p>
          </div>
          
          <button className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary/50 text-primary font-bold rounded-xl hover:border-primary hover:bg-primary/5 transition-all">
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex items-center gap-2 text-foreground/60">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Filter by chain:</span>
          </div>
          {chains.map((chain) => (
            <button
              key={chain}
              onClick={() => setSelectedChain(chain)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                selectedChain === chain
                  ? 'bg-primary text-black'
                  : 'bg-secondary/30 text-foreground/70 hover:bg-secondary/50'
              }`}
            >
              {chain === 'all' ? 'All Chains' : chain}
            </button>
          ))}
        </div>

        {/* Data Table */}
        <div className="glass rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-foreground/60 uppercase tracking-wider">
                    #
                  </th>
                  <SortHeader field="name" label="Project" />
                  <SortHeader field="chain" label="Chain" />
                  <SortHeader field="category" label="Category" />
                  <SortHeader field="revenue" label="Revenue" />
                  <SortHeader field="fees" label="Fees" />
                  <SortHeader field="volume" label="Volume" />
                  <SortHeader field="change_percent" label="24h Change" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  [...Array(10)].map((_, i) => (
                    <tr key={i}>
                      {[...Array(8)].map((_, j) => (
                        <td key={j} className="px-4 py-4">
                          <div className="h-4 bg-muted/30 rounded animate-pulse w-20" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filteredAndSortedProjects.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center">
                      <Table className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
                      <p className="text-foreground/60">No projects found</p>
                    </td>
                  </tr>
                ) : (
                  filteredAndSortedProjects.map((project, index) => (
                    <tr key={project.id} className="hover:bg-primary/5 transition-colors">
                      <td className="px-4 py-4 text-foreground/50 text-sm">
                        {index + 1}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary/30 to-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">
                              {project.name.charAt(0)}
                            </span>
                          </div>
                          <span className="font-medium">{project.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="px-2 py-1 bg-secondary/50 rounded text-xs font-medium">
                          {project.chain}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-foreground/70 text-sm">
                        {project.category}
                      </td>
                      <td className="px-4 py-4 font-mono text-sm">
                        {formatNumber(project.revenue || 0)}
                      </td>
                      <td className="px-4 py-4 font-mono text-sm">
                        {formatNumber(project.fees || 0)}
                      </td>
                      <td className="px-4 py-4 font-mono text-sm">
                        {formatNumber(project.volume || 0)}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                          (project.change_percent || 0) >= 0 ? 'text-green-500' : 'text-red-500'
                        }`}>
                          {(project.change_percent || 0) >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {Math.abs(project.change_percent || 0).toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-6 flex items-center justify-between text-sm text-foreground/50">
          <span>
            Showing {filteredAndSortedProjects.length} of {projects.length} projects
          </span>
          <span>
            Last updated: {new Date().toLocaleString()}
          </span>
        </div>
      </main>
    </div>
  )
}
