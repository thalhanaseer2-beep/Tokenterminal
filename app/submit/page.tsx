'use client'

import { Navbar } from '@/components/navbar'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function SubmitProject() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: '',
    category: 'DeFi',
    chain: 'Ethereum',
    logo: '',
  })

  const chains = ['Ethereum', 'Solana', 'Polygon', 'Arbitrum', 'Optimism', 'Base']
  const categories = ['DeFi', 'NFT', 'Gaming', 'Layer2', 'Infrastructure', 'Token']

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
      } else {
        setUser(user)
      }
      setLoading(false)
    }
    getUser()
  }, [supabase.auth, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const { error: insertError } = await supabase
        .from('projects')
        .insert([
          {
            name: formData.name,
            description: formData.description,
            url: formData.url,
            category: formData.category,
            chain: formData.chain,
            logo: formData.logo,
            user_id: user.id,
            approved: false,
            revenue: 0,
            fees: 0,
            volume: 0,
            change_percent: 0,
          },
        ])

      if (insertError) throw insertError

      setSuccess(true)
      setFormData({
        name: '',
        description: '',
        url: '',
        category: 'DeFi',
        chain: 'Ethereum',
        logo: '',
      })

      setTimeout(() => {
        router.push('/projects')
      }, 2000)
    } catch (err: any) {
      setError(err.message || 'Failed to submit project')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-12">
          <div className="glass rounded-xl h-96 animate-pulse" />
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

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Submit Your Project
          </h1>
          <p className="text-foreground/60">
            List your crypto project on TokenTerminal. Our team will review and approve submissions.
          </p>
        </div>

        {success && (
          <div className="mb-8 glass border-l-4 border-green-500 rounded-lg p-4 bg-green-500/10">
            <p className="text-green-400 font-medium">
              ✓ Project submitted successfully! Redirecting to projects page...
            </p>
          </div>
        )}

        {error && (
          <div className="mb-8 glass border-l-4 border-destructive rounded-lg p-4 bg-destructive/10">
            <p className="text-destructive font-medium">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass rounded-xl p-8 space-y-6">
          {/* Project Name */}
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              Project Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
              placeholder="Enter project name"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors resize-none"
              placeholder="Describe your project"
              rows={4}
            />
          </div>

          {/* Website URL */}
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              Website URL *
            </label>
            <input
              type="url"
              required
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
              placeholder="https://..."
            />
          </div>

          {/* Grid: Category and Chain */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary/50 transition-colors"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-card text-foreground">{cat}</option>
                ))}
              </select>
            </div>

            {/* Chain */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Blockchain *
              </label>
              <select
                required
                value={formData.chain}
                onChange={(e) => setFormData({ ...formData, chain: e.target.value })}
                className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:border-primary/50 transition-colors"
              >
                {chains.map(chain => (
                  <option key={chain} value={chain} className="bg-card text-foreground">{chain}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Logo URL */}
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              Logo URL
            </label>
            <input
              type="url"
              value={formData.logo}
              onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
              className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
              placeholder="https://..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-lg gold-glow-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Project'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border-2 border-primary/50 text-primary rounded-lg hover:border-primary hover:bg-primary/5 transition-all font-medium"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-8 glass rounded-xl p-6">
          <h3 className="text-lg font-bold text-primary mb-4">Submission Guidelines</h3>
          <ul className="space-y-2 text-foreground/70">
            <li>✓ Provide accurate project information</li>
            <li>✓ Include a valid website URL</li>
            <li>✓ Use a clear project logo or image</li>
            <li>✓ Submissions are reviewed within 48 hours</li>
            <li>✓ Only approved projects appear on our platform</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
