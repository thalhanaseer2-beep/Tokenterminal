'use client'

import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Send, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'

export default function SubmitArticlePage() {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Research',
    image_url: '',
  })

  const categories = ['Research', 'Analysis', 'Tutorial', 'News', 'Opinion']

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [supabase.auth])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!user) {
      setError('You must be logged in to submit an article')
      setLoading(false)
      return
    }

    // Calculate reading time (rough estimate: 200 words per minute)
    const wordCount = formData.content.split(/\s+/).length
    const readingTime = Math.max(1, Math.ceil(wordCount / 200))

    const { error: insertError } = await supabase
      .from('articles')
      .insert({
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category,
        image_url: formData.image_url || null,
        author_id: user.id,
        author_name: user.email?.split('@')[0] || 'Anonymous',
        reading_time: readingTime,
        published: false, // Requires approval
      })

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-2xl mx-auto px-6 py-20">
          <div className="glass rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="w-8 h-8 text-black" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Article Submitted!</h1>
            <p className="text-foreground/70 mb-8">
              Your article has been submitted for review. Once approved, it will be visible to all users.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/articles"
                className="px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl gold-glow-hover transition-all"
              >
                View Articles
              </Link>
              <button
                onClick={() => {
                  setSuccess(false)
                  setFormData({
                    title: '',
                    excerpt: '',
                    content: '',
                    category: 'Research',
                    image_url: '',
                  })
                }}
                className="px-6 py-3 border-2 border-primary/50 text-primary font-bold rounded-xl hover:border-primary hover:bg-primary/5 transition-all"
              >
                Write Another
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Back Link */}
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Write an Article
            </span>
          </h1>
          <p className="text-foreground/60">
            Share your insights with the crypto community
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass rounded-2xl p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter article title"
                className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Excerpt *
              </label>
              <textarea
                required
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="A brief summary of your article (displayed in previews)"
                rows={2}
                className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors resize-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 text-foreground outline-none focus:border-primary/50 transition-colors"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Featured Image URL */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Featured Image URL (optional)
              </label>
              <div className="relative">
                <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-secondary/30 border border-border rounded-xl pl-12 pr-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                Content * (HTML supported)
              </label>
              <textarea
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Write your article content here. You can use HTML tags for formatting."
                rows={15}
                className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 text-foreground placeholder-foreground/40 outline-none focus:border-primary/50 transition-colors resize-y font-mono text-sm"
              />
              <p className="text-xs text-foreground/50 mt-2">
                Tip: Use &lt;p&gt;, &lt;h2&gt;, &lt;h3&gt;, &lt;strong&gt;, &lt;em&gt;, &lt;a&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;li&gt; tags for formatting
              </p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/50 rounded-xl p-4">
              <p className="text-destructive text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-4 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl gold-glow-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              'Submitting...'
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit Article
              </>
            )}
          </button>
        </form>
      </main>
    </div>
  )
}
