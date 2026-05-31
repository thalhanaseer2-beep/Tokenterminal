'use client'

import { Navbar } from '@/components/navbar'
import { useState } from 'react'
import { Lock, Download, FileText, Database, Clock, Shield, Star, TrendingUp, Eye, Copy } from 'lucide-react'

interface Dataset {
  name: string
  description: string
  size: string
  format: string
  updated: string
  premium: boolean
  fileCount?: number
}

interface Report {
  title: string
  description: string
  pages: number
  date: string
  downloads: number
}

export default function DataRoomPage() {
  const [copiedDataset, setCopiedDataset] = useState<string | null>(null)
  const [selectedFormat, setSelectedFormat] = useState<'csv' | 'json'>('csv')

  const datasets: Dataset[] = [
    {
      name: 'Complete Revenue Dataset',
      description: 'Historical revenue data for all tracked protocols since inception with daily granularity',
      size: '2.4 GB',
      format: 'CSV, JSON, Parquet',
      updated: '2 hours ago',
      premium: true,
      fileCount: 12,
    },
    {
      name: 'On-chain Metrics',
      description: 'Daily active users, transaction counts, and TVL for all chains and protocols',
      size: '1.8 GB',
      format: 'CSV, JSON, Parquet',
      updated: '1 hour ago',
      premium: true,
      fileCount: 8,
    },
    {
      name: 'Token Economics',
      description: 'Token supply, inflation rates, distribution data, and holder analysis',
      size: '890 MB',
      format: 'CSV, JSON',
      updated: '3 hours ago',
      premium: true,
      fileCount: 6,
    },
    {
      name: 'Protocol Comparisons',
      description: 'Side-by-side metrics for competing protocols with 12-month history',
      size: '450 MB',
      format: 'CSV, JSON',
      updated: '30 minutes ago',
      premium: false,
      fileCount: 4,
    },
    {
      name: 'User Behavior Analytics',
      description: 'User cohort analysis, retention rates, and growth metrics',
      size: '650 MB',
      format: 'CSV, JSON',
      updated: '45 minutes ago',
      premium: true,
      fileCount: 5,
    },
  ]

  const reports: Report[] = [
    {
      title: 'Q2 2024 DeFi Report',
      description: 'Comprehensive analysis of DeFi protocol performance, market trends, and risk assessment',
      pages: 52,
      date: 'May 2024',
      downloads: 2340,
    },
    {
      title: 'Layer 2 Scaling Analysis',
      description: 'Deep dive into L2 adoption, economic viability, and competition between solutions',
      pages: 38,
      date: 'Apr 2024',
      downloads: 1890,
    },
    {
      title: 'NFT Market Overview',
      description: 'NFT marketplace revenue, user trends, collection performance, and market dynamics',
      pages: 31,
      date: 'Mar 2024',
      downloads: 1245,
    },
  ]

  const handleCopyDataset = (name: string) => {
    setCopiedDataset(name)
    setTimeout(() => setCopiedDataset(null), 2000)
  }

  const handleDownload = (name: string) => {
    console.log('[v0] Downloading dataset:', name, 'Format:', selectedFormat)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold">
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    Data Room
                  </span>
                </h1>
                <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">
                  PREMIUM
                </span>
              </div>
              <p className="text-foreground/60">
                Access comprehensive datasets and research reports with no authentication required
              </p>
            </div>
            
            <div className="flex items-center gap-3 text-sm text-foreground/60">
              <Eye className="w-4 h-4 text-primary" />
              Public Access Enabled
            </div>
          </div>

          {/* Format Selector */}
          <div className="glass rounded-lg p-4 inline-flex gap-2">
            <span className="text-sm text-foreground/60 flex items-center">Export Format:</span>
            {['csv', 'json'].map((format) => (
              <button
                key={format}
                onClick={() => setSelectedFormat(format as 'csv' | 'json')}
                className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                  selectedFormat === format
                    ? 'bg-primary text-black'
                    : 'bg-secondary/50 text-foreground/70 hover:bg-secondary'
                }`}
              >
                {format.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Database, label: 'Raw Data', desc: 'Direct access to datasets' },
            { icon: Clock, label: 'Real-time', desc: 'Updated every hour' },
            { icon: Download, label: 'Bulk Export', desc: 'Download full datasets' },
            { icon: Eye, label: 'Public', desc: 'No login required' },
          ].map((feature) => (
            <div key={feature.label} className="glass rounded-xl p-4 text-center hover:border-primary/50 transition-all">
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
              <div key={dataset.name} className="glass rounded-xl p-6 hover:border-primary/30 transition-all group">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-lg">{dataset.name}</h3>
                      {dataset.premium && (
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          Premium
                        </span>
                      )}
                    </div>
                    <p className="text-foreground/70 mb-3">{dataset.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-foreground/60">
                      <span className="flex items-center gap-1">
                        <Database className="w-4 h-4" />
                        {dataset.fileCount} files
                      </span>
                      <span>Size: {dataset.size}</span>
                      <span>Format: {dataset.format}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {dataset.updated}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 lg:w-48">
                    <button
                      onClick={() => handleDownload(dataset.name)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary/80 text-black font-medium rounded-lg hover:shadow-lg transition-all"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button
                      onClick={() => handleCopyDataset(dataset.name)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary/50 text-foreground/70 hover:bg-secondary rounded-lg transition-all"
                    >
                      <Copy className="w-4 h-4" />
                      {copiedDataset === dataset.name ? 'Copied!' : 'Copy Link'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reports */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Research Reports</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <div key={report.title} className="glass rounded-xl p-6 hover:border-primary/30 transition-all group">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                  {report.title}
                </h3>
                <p className="text-sm text-foreground/60 mb-4">{report.description}</p>
                <div className="flex items-center justify-between text-xs text-foreground/50 mb-4">
                  <span>{report.pages} pages</span>
                  <span>{report.date}</span>
                </div>
                <div className="text-xs text-foreground/60 mb-4 pb-4 border-b border-border/50">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  {report.downloads.toLocaleString()} downloads
                </div>
                <button className="w-full px-4 py-2 border-2 border-primary/50 text-primary font-medium rounded-lg hover:bg-primary/10 transition-all">
                  View Report
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Stats */}
        <div className="glass rounded-xl p-6 md:p-8">
          <h3 className="font-bold text-lg mb-6">Public Access Statistics</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-foreground/60 mb-2">Total Downloads</p>
              <p className="text-3xl font-bold text-primary">14,827</p>
              <p className="text-xs text-foreground/50 mt-2">This month</p>
            </div>
            <div className="p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-foreground/60 mb-2">Active Users</p>
              <p className="text-3xl font-bold text-primary">3,214</p>
              <p className="text-xs text-foreground/50 mt-2">Last 7 days</p>
            </div>
            <div className="p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-foreground/60 mb-2">Data Served</p>
              <p className="text-3xl font-bold text-primary">24.5 GB</p>
              <p className="text-xs text-foreground/50 mt-2">Total bandwidth</p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 p-4 bg-primary/5 border border-primary/20 rounded-lg text-sm text-foreground/70">
          <p>
            All datasets are publicly accessible without authentication. Premium features include real-time updates, custom exports, and API access.
          </p>
        </div>
      </main>
    </div>
  )
}
