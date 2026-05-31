'use client'

import { Navbar } from '@/components/navbar'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { 
  Check, X, Trash2, Edit3, Eye, Search, 
  Filter, RefreshCw, AlertCircle, CheckCircle,
  Clock, BarChart3
} from 'lucide-react'

interface Project {
  id: string
  name: string
  description: string
  url: string
  category: string
  chain: string
  logo: string
  approved: boolean
  revenue: number
  fees: number
  volume: number
  change_percent: number
  user_id: string
  created_at: string
}

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const initialize = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login?redirect=/admin')
        return
      }
      setUser(user)
      fetchProjects()
    }
    initialize()
  }, [supabase.auth, router])

  const fetchProjects = async () => {
    setLoading(true)
    try {
      // For admin, we need to fetch ALL projects including unapproved ones
      // This requires bypassing RLS or having admin policies
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
      showMessage('error', 'Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleApprove = async (id: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .update({ approved: true })
        .eq('id', id)

      if (error) throw error
      
      setProjects(projects.map(p => p.id === id ? { ...p, approved: true } : p))
      showMessage('success', 'Project approved successfully')
    } catch (error) {
      showMessage('error', 'Failed to approve project')
    }
  }

  const handleReject = async (id: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .update({ approved: false })
        .eq('id', id)

      if (error) throw error
      
      setProjects(projects.map(p => p.id === id ? { ...p, approved: false } : p))
      showMessage('success', 'Project rejected')
    } catch (error) {
      showMessage('error', 'Failed to reject project')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setProjects(projects.filter(p => p.id !== id))
      showMessage('success', 'Project deleted')
    } catch (error) {
      showMessage('error', 'Failed to delete project')
    }
  }

  const handleUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProject) return

    try {
      const { error } = await supabase
        .from('projects')
        .update({
          name: editingProject.name,
          description: editingProject.description,
          url: editingProject.url,
          category: editingProject.category,
          chain: editingProject.chain,
          revenue: editingProject.revenue,
          fees: editingProject.fees,
          volume: editingProject.volume,
          change_percent: editingProject.change_percent,
        })
        .eq('id', editingProject.id)

      if (error) throw error
      
      setProjects(projects.map(p => p.id === editingProject.id ? editingProject : p))
      setEditingProject(null)
      showMessage('success', 'Project updated successfully')
    } catch (error) {
      showMessage('error', 'Failed to update project')
    }
  }

  const filteredProjects = projects.filter(p => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'pending' ? !p.approved :
      p.approved

    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.chain.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const stats = {
    total: projects.length,
    approved: projects.filter(p => p.approved).length,
    pending: projects.filter(p => !p.approved).length,
  }

  if (loading && !user) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="glass rounded-xl h-96 animate-pulse" />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-foreground/60">Manage project submissions and approvals</p>
        </div>

        {/* Message Toast */}
        {message && (
          <div className={`fixed top-24 right-6 z-50 glass rounded-lg p-4 flex items-center gap-3 animate-slide-in ${
            message.type === 'success' ? 'border-green-500/50' : 'border-destructive/50'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <AlertCircle className="w-5 h-5 text-destructive" />
            )}
            <span className={message.type === 'success' ? 'text-green-400' : 'text-destructive'}>
              {message.text}
            </span>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-foreground/60 text-sm">Total Projects</p>
                <p className="text-2xl font-bold text-primary">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-foreground/60 text-sm">Approved</p>
                <p className="text-2xl font-bold text-green-400">{stats.approved}</p>
              </div>
            </div>
          </div>
          <div className="glass rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-foreground/60 text-sm">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 glass rounded-lg px-4 py-3 flex items-center gap-3">
            <Search className="w-5 h-5 text-primary/60" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-foreground/40"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'pending', 'approved'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                  filter === f
                    ? 'bg-primary text-black'
                    : 'glass text-foreground/70 hover:text-primary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            onClick={fetchProjects}
            className="p-3 glass rounded-lg text-foreground/70 hover:text-primary transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {/* Projects Table */}
        {loading ? (
          <div className="glass rounded-xl p-8">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-muted/20 rounded-lg animate-pulse" />
              ))}
            </div>
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="glass rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Project</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Chain</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Revenue</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="border-b border-border/50 hover:bg-primary/5 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-primary">{project.name}</p>
                          <p className="text-xs text-foreground/50 truncate max-w-[200px]">{project.url}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                          {project.chain}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground/70">{project.category}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                          project.approved 
                            ? 'bg-green-500/10 text-green-400' 
                            : 'bg-yellow-500/10 text-yellow-400'
                        }`}>
                          {project.approved ? 'Approved' : 'Pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground/70">
                        ${project.revenue.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {!project.approved ? (
                            <button
                              onClick={() => handleApprove(project.id)}
                              className="p-2 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500/20 transition-colors"
                              title="Approve"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleReject(project.id)}
                              className="p-2 bg-yellow-500/10 text-yellow-400 rounded-lg hover:bg-yellow-500/20 transition-colors"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => setEditingProject(project)}
                            className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <a
                            href={`/projects/${project.id}`}
                            className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDelete(project.id)}
                            className="p-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="glass rounded-xl p-12 text-center">
            <p className="text-foreground/60">No projects found matching your filters</p>
          </div>
        )}

        {/* Edit Modal */}
        {editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80">
            <div className="glass rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-primary mb-6">Edit Project</h2>
              <form onSubmit={handleUpdateProject} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Name</label>
                    <input
                      type="text"
                      value={editingProject.name}
                      onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">URL</label>
                    <input
                      type="url"
                      value={editingProject.url}
                      onChange={(e) => setEditingProject({ ...editingProject, url: e.target.value })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Chain</label>
                    <input
                      type="text"
                      value={editingProject.chain}
                      onChange={(e) => setEditingProject({ ...editingProject, chain: e.target.value })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Category</label>
                    <input
                      type="text"
                      value={editingProject.category}
                      onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Revenue ($)</label>
                    <input
                      type="number"
                      value={editingProject.revenue}
                      onChange={(e) => setEditingProject({ ...editingProject, revenue: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Fees ($)</label>
                    <input
                      type="number"
                      value={editingProject.fees}
                      onChange={(e) => setEditingProject({ ...editingProject, fees: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Volume ($)</label>
                    <input
                      type="number"
                      value={editingProject.volume}
                      onChange={(e) => setEditingProject({ ...editingProject, volume: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">Change %</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingProject.change_percent}
                      onChange={(e) => setEditingProject({ ...editingProject, change_percent: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-2">Description</label>
                  <textarea
                    value={editingProject.description}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="w-full bg-secondary/30 border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:border-primary/50 resize-none"
                    rows={3}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-lg gold-glow-hover transition-all"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-6 py-3 border-2 border-primary/50 text-primary rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
