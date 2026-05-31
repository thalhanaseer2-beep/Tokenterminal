'use client'

import { Navbar } from '@/components/navbar'
import { useState } from 'react'
import { Code, Copy, Check, Terminal, Key, Zap, Database, Globe } from 'lucide-react'

const endpoints = [
  {
    method: 'GET',
    path: '/api/projects',
    description: 'Get all approved projects',
    params: [
      { name: 'chain', type: 'string', description: 'Filter by blockchain' },
      { name: 'category', type: 'string', description: 'Filter by category' },
      { name: 'limit', type: 'number', description: 'Limit results (default: 50)' },
    ],
    response: `{
  "projects": [
    {
      "id": "uuid",
      "name": "Uniswap",
      "chain": "Ethereum",
      "category": "DEX",
      "revenue": 1250000,
      "fees": 890000,
      "volume": 5600000000,
      "change_percent": 5.67
    }
  ],
  "total": 150
}`,
  },
  {
    method: 'GET',
    path: '/api/stats',
    description: 'Get platform statistics',
    params: [],
    response: `{
  "totalProjects": 150,
  "totalChains": 12,
  "totalVolume": 125000000000,
  "totalUsers": 2500000
}`,
  },
  {
    method: 'GET',
    path: '/api/projects/:id',
    description: 'Get project details by ID',
    params: [
      { name: 'id', type: 'string', description: 'Project UUID', required: true },
    ],
    response: `{
  "id": "uuid",
  "name": "Uniswap",
  "description": "Leading DEX protocol",
  "chain": "Ethereum",
  "category": "DEX",
  "url": "https://uniswap.org",
  "revenue": 1250000,
  "fees": 890000,
  "volume": 5600000000,
  "change_percent": 5.67,
  "created_at": "2024-01-15T00:00:00Z"
}`,
  },
]

export default function ApiDocsPage() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)

  const copyToClipboard = (text: string, endpoint: string) => {
    navigator.clipboard.writeText(text)
    setCopiedEndpoint(endpoint)
    setTimeout(() => setCopiedEndpoint(null), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              API Documentation
            </span>
          </h1>
          <p className="text-foreground/60">
            Access real-time crypto analytics data programmatically
          </p>
        </div>

        {/* Quick Start */}
        <div className="glass rounded-2xl p-8 mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Quick Start
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-3">Base URL</h3>
              <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm flex items-center justify-between">
                <code>https://your-domain.vercel.app/api</code>
                <button
                  onClick={() => copyToClipboard('https://your-domain.vercel.app/api', 'baseurl')}
                  className="p-1.5 hover:bg-primary/20 rounded transition-colors"
                >
                  {copiedEndpoint === 'baseurl' ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-foreground/50" />
                  )}
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-3">Example Request</h3>
              <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm">
                <code className="text-primary">curl</code>
                <code> -X GET \</code>
                <br />
                <code>  &quot;https://your-domain.vercel.app/api/projects&quot;</code>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Globe, label: 'REST API', desc: 'Standard HTTP methods' },
            { icon: Database, label: 'Real-time', desc: 'Live blockchain data' },
            { icon: Key, label: 'No Auth', desc: 'Public endpoints' },
            { icon: Terminal, label: 'JSON', desc: 'Clean responses' },
          ].map((feature) => (
            <div key={feature.label} className="glass rounded-xl p-4 text-center">
              <feature.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="font-medium text-sm">{feature.label}</div>
              <div className="text-xs text-foreground/50">{feature.desc}</div>
            </div>
          ))}
        </div>

        {/* Endpoints */}
        <h2 className="text-xl font-bold mb-6">Endpoints</h2>
        
        <div className="space-y-6">
          {endpoints.map((endpoint) => (
            <div key={endpoint.path} className="glass rounded-2xl overflow-hidden">
              {/* Endpoint Header */}
              <div className="p-6 border-b border-border">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    endpoint.method === 'GET' ? 'bg-green-500/20 text-green-500' :
                    endpoint.method === 'POST' ? 'bg-blue-500/20 text-blue-500' :
                    'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {endpoint.method}
                  </span>
                  <code className="font-mono text-sm">{endpoint.path}</code>
                </div>
                <p className="text-sm text-foreground/60">{endpoint.description}</p>
              </div>

              {/* Parameters */}
              {endpoint.params.length > 0 && (
                <div className="p-6 border-b border-border">
                  <h4 className="text-sm font-medium mb-3">Parameters</h4>
                  <div className="space-y-2">
                    {endpoint.params.map((param) => (
                      <div key={param.name} className="flex items-start gap-4 text-sm">
                        <code className="px-2 py-0.5 bg-secondary/50 rounded font-mono text-primary">
                          {param.name}
                        </code>
                        <span className="text-foreground/50">{param.type}</span>
                        <span className="text-foreground/70 flex-1">{param.description}</span>
                        {param.required && (
                          <span className="text-xs text-destructive">required</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Response */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium">Response</h4>
                  <button
                    onClick={() => copyToClipboard(endpoint.response, endpoint.path)}
                    className="flex items-center gap-1 text-xs text-foreground/50 hover:text-primary transition-colors"
                  >
                    {copiedEndpoint === endpoint.path ? (
                      <>
                        <Check className="w-3 h-3" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="bg-secondary/30 rounded-lg p-4 overflow-x-auto text-sm font-mono text-foreground/80">
                  {endpoint.response}
                </pre>
              </div>
            </div>
          ))}
        </div>

        {/* Rate Limits */}
        <div className="mt-12 glass rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-4">Rate Limits</h2>
          <div className="text-sm text-foreground/70 space-y-2">
            <p>Public API endpoints are rate limited to ensure fair usage:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>100 requests per minute per IP</li>
              <li>1000 requests per hour per IP</li>
              <li>Contact us for higher limits</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
