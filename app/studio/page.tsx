'use client'

import { Navbar } from '@/components/navbar'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'
import { Plus, LayoutDashboard, Settings, Trash2, Save, BarChart3, LineChart, PieChart, Table } from 'lucide-react'

interface Dashboard {
  id: string
  name: string
  widgets: any[]
  created_at: string
}

const widgetTypes = [
  { type: 'line_chart', label: 'Line Chart', icon: LineChart },
  { type: 'bar_chart', label: 'Bar Chart', icon: BarChart3 },
  { type: 'pie_chart', label: 'Pie Chart', icon: PieChart },
  { type: 'table', label: 'Data Table', icon: Table },
]

export default function StudioPage() {
  const [user, setUser] = useState<any>(null)
  const [dashboards, setDashboards] = useState<Dashboard[]>([])
  const [activeDashboard, setActiveDashboard] = useState<Dashboard | null>(null)
  const [showNewDashboard, setShowNewDashboard] = useState(false)
  const [newDashboardName, setNewDashboardName] = useState('')
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (user) {
        // For demo, use local state
        const savedDashboards = localStorage.getItem(`dashboards_${user.id}`)
        if (savedDashboards) {
          setDashboards(JSON.parse(savedDashboards))
        }
      }
    }
    getUser()
  }, [supabase.auth])

  const createDashboard = () => {
    if (!newDashboardName.trim()) return
    
    const newDashboard: Dashboard = {
      id: Date.now().toString(),
      name: newDashboardName,
      widgets: [],
      created_at: new Date().toISOString(),
    }
    
    const updatedDashboards = [...dashboards, newDashboard]
    setDashboards(updatedDashboards)
    localStorage.setItem(`dashboards_${user.id}`, JSON.stringify(updatedDashboards))
    setNewDashboardName('')
    setShowNewDashboard(false)
    setActiveDashboard(newDashboard)
  }

  const deleteDashboard = (id: string) => {
    const updatedDashboards = dashboards.filter(d => d.id !== id)
    setDashboards(updatedDashboards)
    localStorage.setItem(`dashboards_${user.id}`, JSON.stringify(updatedDashboards))
    if (activeDashboard?.id === id) {
      setActiveDashboard(null)
    }
  }

  const addWidget = (type: string) => {
    if (!activeDashboard) return
    
    const newWidget = {
      id: Date.now().toString(),
      type,
      title: `New ${type.replace('_', ' ')}`,
      config: {},
    }
    
    const updatedDashboard = {
      ...activeDashboard,
      widgets: [...activeDashboard.widgets, newWidget],
    }
    
    const updatedDashboards = dashboards.map(d => 
      d.id === activeDashboard.id ? updatedDashboard : d
    )
    
    setDashboards(updatedDashboards)
    setActiveDashboard(updatedDashboard)
    localStorage.setItem(`dashboards_${user.id}`, JSON.stringify(updatedDashboards))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-73px)] border-r border-border p-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg">My Dashboards</h2>
            <button
              onClick={() => setShowNewDashboard(true)}
              className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
            >
              <Plus className="w-5 h-5 text-primary" />
            </button>
          </div>

          {/* New Dashboard Form */}
          {showNewDashboard && (
            <div className="mb-4 p-3 glass rounded-lg">
              <input
                type="text"
                placeholder="Dashboard name"
                value={newDashboardName}
                onChange={(e) => setNewDashboardName(e.target.value)}
                className="w-full bg-secondary/30 border border-border rounded px-3 py-2 text-sm mb-2 outline-none focus:border-primary/50"
              />
              <div className="flex gap-2">
                <button
                  onClick={createDashboard}
                  className="flex-1 px-3 py-1.5 bg-primary text-black text-sm font-medium rounded"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowNewDashboard(false)}
                  className="px-3 py-1.5 text-sm text-foreground/70 hover:text-foreground"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Dashboard List */}
          <div className="space-y-2">
            {dashboards.map((dashboard) => (
              <div
                key={dashboard.id}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                  activeDashboard?.id === dashboard.id
                    ? 'bg-primary/20 border border-primary/30'
                    : 'hover:bg-secondary/50'
                }`}
                onClick={() => setActiveDashboard(dashboard)}
              >
                <div className="flex items-center gap-2">
                  <LayoutDashboard className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium truncate">{dashboard.name}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteDashboard(dashboard.id)
                  }}
                  className="p-1 hover:bg-destructive/20 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3 h-3 text-destructive" />
                </button>
              </div>
            ))}
            
            {dashboards.length === 0 && !showNewDashboard && (
              <p className="text-sm text-foreground/50 text-center py-8">
                No dashboards yet. Create one to get started!
              </p>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeDashboard ? (
            <>
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">{activeDashboard.name}</h1>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-secondary/50 rounded-lg transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button className="px-4 py-2 bg-primary text-black font-medium rounded-lg flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>
              </div>

              {/* Widget Toolbar */}
              <div className="glass rounded-xl p-4 mb-6">
                <p className="text-sm text-foreground/60 mb-3">Add Widget</p>
                <div className="flex gap-3">
                  {widgetTypes.map((widget) => (
                    <button
                      key={widget.type}
                      onClick={() => addWidget(widget.type)}
                      className="flex items-center gap-2 px-4 py-2 bg-secondary/30 hover:bg-secondary/50 rounded-lg transition-colors"
                    >
                      <widget.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm">{widget.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Widgets Grid */}
              {activeDashboard.widgets.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {activeDashboard.widgets.map((widget) => (
                    <div key={widget.id} className="glass rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium">{widget.title}</h3>
                        <button className="p-1 hover:bg-destructive/20 rounded">
                          <Trash2 className="w-4 h-4 text-foreground/50" />
                        </button>
                      </div>
                      <div className="h-48 bg-secondary/20 rounded-lg flex items-center justify-center">
                        <span className="text-foreground/50">
                          Configure {widget.type.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass rounded-xl p-12 text-center">
                  <LayoutDashboard className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
                  <h3 className="text-lg font-medium mb-2">Empty Dashboard</h3>
                  <p className="text-foreground/60">
                    Add widgets using the toolbar above to build your custom dashboard
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <LayoutDashboard className="w-16 h-16 mx-auto mb-4 text-foreground/20" />
                <h2 className="text-xl font-bold mb-2">Welcome to Studio</h2>
                <p className="text-foreground/60 mb-6">
                  Create custom dashboards with your preferred metrics and visualizations
                </p>
                <button
                  onClick={() => setShowNewDashboard(true)}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl gold-glow-hover transition-all"
                >
                  Create Your First Dashboard
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
