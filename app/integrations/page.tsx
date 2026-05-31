'use client'

import { Navbar } from '@/components/navbar'
import { ExternalLink, Check } from 'lucide-react'
import Link from 'next/link'

const integrations = [
  {
    name: 'Google Sheets',
    description: 'Import TokenTerminal data directly into your spreadsheets',
    logo: '📊',
    features: ['Auto-refresh data', 'Custom queries', 'Historical data'],
    status: 'available',
  },
  {
    name: 'Dune Analytics',
    description: 'Cross-reference with on-chain Dune queries',
    logo: '🔮',
    features: ['SQL queries', 'Dashboard sync', 'Custom visualizations'],
    status: 'available',
  },
  {
    name: 'Notion',
    description: 'Embed live data widgets in your Notion workspace',
    logo: '📝',
    features: ['Live embeds', 'Database sync', 'Templates'],
    status: 'available',
  },
  {
    name: 'Discord',
    description: 'Get real-time alerts and updates in your Discord server',
    logo: '💬',
    features: ['Price alerts', 'New project notifications', 'Daily summaries'],
    status: 'coming_soon',
  },
  {
    name: 'Telegram',
    description: 'Receive notifications and query data via Telegram bot',
    logo: '✈️',
    features: ['Bot commands', 'Custom alerts', 'Portfolio tracking'],
    status: 'coming_soon',
  },
  {
    name: 'Zapier',
    description: 'Connect TokenTerminal to 5000+ apps',
    logo: '⚡',
    features: ['Automated workflows', 'Custom triggers', 'No-code setup'],
    status: 'coming_soon',
  },
]

const dataProviders = [
  { name: 'Ethereum', status: 'live' },
  { name: 'Solana', status: 'live' },
  { name: 'Polygon', status: 'live' },
  { name: 'Arbitrum', status: 'live' },
  { name: 'Optimism', status: 'live' },
  { name: 'Avalanche', status: 'live' },
  { name: 'BSC', status: 'live' },
  { name: 'Base', status: 'beta' },
]

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Integrations
            </span>
          </h1>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Connect TokenTerminal data with your favorite tools and workflows
          </p>
        </div>

        {/* Integration Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {integrations.map((integration) => (
            <div 
              key={integration.name} 
              className="glass rounded-2xl p-6 hover:border-primary/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{integration.logo}</span>
                {integration.status === 'available' ? (
                  <span className="px-2 py-1 bg-green-500/20 text-green-500 text-xs font-medium rounded-full">
                    Available
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full">
                    Coming Soon
                  </span>
                )}
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {integration.name}
              </h3>
              <p className="text-sm text-foreground/60 mb-4">
                {integration.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {integration.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground/70">
                    <Check className="w-4 h-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              {integration.status === 'available' ? (
                <button className="w-full px-4 py-2 bg-gradient-to-r from-primary to-primary/80 text-black font-medium rounded-lg gold-glow-hover transition-all flex items-center justify-center gap-2">
                  Connect
                  <ExternalLink className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  disabled
                  className="w-full px-4 py-2 bg-secondary/50 text-foreground/50 font-medium rounded-lg cursor-not-allowed"
                >
                  Notify Me
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Data Providers */}
        <div className="glass rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-2">Supported Chains</h2>
          <p className="text-foreground/60 mb-8">
            We aggregate data from the following blockchain networks
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dataProviders.map((provider) => (
              <div 
                key={provider.name}
                className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl"
              >
                <span className="font-medium">{provider.name}</span>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                  provider.status === 'live' 
                    ? 'bg-green-500/20 text-green-500'
                    : 'bg-yellow-500/20 text-yellow-500'
                }`}>
                  {provider.status === 'live' ? 'Live' : 'Beta'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold mb-2">Need a custom integration?</h3>
          <p className="text-foreground/60 mb-6">
            Our API provides full access to all TokenTerminal data
          </p>
          <Link
            href="/api-docs"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl gold-glow-hover transition-all"
          >
            View API Documentation
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  )
}
