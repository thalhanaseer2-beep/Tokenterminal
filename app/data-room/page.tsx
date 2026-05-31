'use client'

import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'
import { Lock, Download, FileText, Database, Clock, Shield, Star, TrendingUp } from 'lucide-react'

export default function DataRoomPage() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [supabase.auth])

  const datasets = [
    {
      name: 'Complete Revenue Dataset',
      description: 'Historical revenue data for all tracked protocols since inception',
      size: '2.4 GB',
      format: 'CSV, JSON',
      updated: '2 hours ago',
      premium: true,
    },
    {
      name: 'On-chain Metrics',
      description: 'Daily active users, transaction counts, and TVL for all chains',
      size: '1.8 GB',
      format: 'CSV, JSON',
      updated: '1 hour ago',
      premium: true,
    },
    {
      name: 'Token Economics',
      description: 'Token supply, inflation rates, and distribution data',
      size: '890 MB',
      format: 'CSV, JSON',
      updated: '3 hours ago',
      premium: true,
    },
    {
      name: 'Protocol Comparisons',
      description: 'Side-by-side metrics for competing protocols',
      size: '450 MB',
      format: 'CSV, JSON',
      updated: '30 minutes ago',
      premium: false,
    },
  ]

  const reports = [
    {
      title: 'Q1 2024 DeFi Report',
      description: 'Comprehensive analysis of DeFi protocol performance',
      pages: 45,
      date: 'Apr 2024',
    },
    {
      title: 'Layer 2 Scaling Analysis',
      description: 'Deep dive into L2 adoption and economics',
      pages: 32,
      date: 'Mar 2024',
    },
    {
      title: 'NFT Market Overview',
      description: 'NFT marketplace revenue and user trends',
      pages: 28,
      date: 'Mar 2024',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-bold">
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Data Room
                </span>
              </h1>
              <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">
                PRO
              </span>
            </div>
            <p className="text-foreground/60">
              Access premium datasets and research reports
            </p>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-foreground/60">
            <Shield className="w-4 h-4 text-primary" />
            Logged in as {user?.email}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Database, label: 'Raw Data', desc: 'Direct database access' },
            { icon: Clock, label: 'Real-time', desc: 'Updated every hour' },
            { icon: Download, label: 'Bulk Export', desc: 'Download full datasets' },
            { icon: Star, label: 'Exclusive', desc: 'Premium insights' },
          ].map((feature) => (
            <div key={feature.label} className="glass rounded-xl p-4 text-center">
              <feature.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="font-bold text-sm">{feature.label}</div>
              <div className="text-xs text-foreground/50">{feature.desc}</div>
            </div>
          ))}
        </div>

        {/* Datasets */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Available Datasets</h2>
          <div className="space-y-4">
            {datasets.map((dataset) => (
              <div key={dataset.name} className="glass rounded-xl p-6 hover:border-primary/30 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold">{dataset.name}</h3>
                      {dataset.premium && (
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full">
                          Premium
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-foreground/60 mb-3">{dataset.description}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-foreground/50">
                      <span>Size: {dataset.size}</span>
                      <span>Format: {dataset.format}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Updated {dataset.updated}
                      </span>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary/80 text-black font-medium rounded-lg gold-glow-hover transition-all whitespace-nowrap">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reports */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Research Reports</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reports.map((report) => (
              <div key={report.title} className="glass rounded-xl p-6 hover:border-primary/30 transition-all group">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                  {report.title}
                </h3>
                <p className="text-sm text-foreground/60 mb-4">{report.description}</p>
                <div className="flex items-center justify-between text-xs text-foreground/50">
                  <span>{report.pages} pages</span>
                  <span>{report.date}</span>
                </div>
                <button className="w-full mt-4 px-4 py-2 border-2 border-primary/50 text-primary font-medium rounded-lg hover:bg-primary/10 transition-all">
                  View Report
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Stats */}
        <div className="mt-12 glass rounded-xl p-6">
          <h3 className="font-bold mb-4">Your Usage This Month</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-foreground/60 mb-1">API Calls</p>
              <p className="text-2xl font-bold">2,450 / 10,000</p>
              <div className="w-full h-2 bg-secondary/50 rounded-full mt-2">
                <div className="h-full bg-primary rounded-full" style={{ width: '24.5%' }} />
              </div>
            </div>
            <div>
              <p className="text-sm text-foreground/60 mb-1">Downloads</p>
              <p className="text-2xl font-bold">12 / 50</p>
              <div className="w-full h-2 bg-secondary/50 rounded-full mt-2">
                <div className="h-full bg-primary rounded-full" style={{ width: '24%' }} />
              </div>
            </div>
            <div>
              <p className="text-sm text-foreground/60 mb-1">Data Storage</p>
              <p className="text-2xl font-bold">4.2 GB / 10 GB</p>
              <div className="w-full h-2 bg-secondary/50 rounded-full mt-2">
                <div className="h-full bg-primary rounded-full" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
