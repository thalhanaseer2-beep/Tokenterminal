'use client'

import { Navbar } from '@/components/navbar'
import { useState } from 'react'
import { Plus, LayoutDashboard, Trash2, Save, BarChart3, LineChart, PieChart, Table, Download, X } from 'lucide-react'
import { LineChart as RechartsLineChart, Line, BarChart as RechartsBarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface Dashboard {
  id: string
  name: string
  widgets: Widget[]
  created_at: string
}

interface Widget {
  id: string
  type: string
  title: string
  config: any
}

const chartData = [
  { name: 'Jan', uniswap: 4000, aave: 2400, curve: 2210 },
  { name: 'Feb', uniswap: 5000, aave: 2800, curve: 2290 },
  { name: 'Mar', uniswap: 3800, aave: 3200, curve: 2000 },
  { name: 'Apr', uniswap: 4300, aave: 2700, curve: 2181 },
  { name: 'May', uniswap: 5200, aave: 3100, curve: 2500 },
  { name: 'Jun', uniswap: 6100, aave: 3400, curve: 2100 },
]

const barChartData = [
  { protocol: 'Uniswap', revenue: 287 },
  { protocol: 'Aave', revenue: 124 },
  { protocol: 'OpenSea', revenue: 98 },
  { protocol: 'Curve', revenue: 54 },
  { protocol: 'Lido', revenue: 87 },
]

const pieChartData = [
  { name: 'DEX', value: 35 },
  { name: 'Lending', value: 28 },
  { name: 'NFT', value: 18 },
  { name: 'Staking', value: 12 },
  { name: 'Other', value: 7 },
]

const COLORS = ['#FFD700', '#C9A227', '#f5a623', '#a67c00', '#8b6600']

const widgetTypes = [
  { type: 'line_chart', label: 'Line Chart', icon: LineChart },
  { type: 'bar_chart', label: 'Bar Chart', icon: BarChart3 },
  { type: 'pie_chart', label: 'Pie Chart', icon: PieChart },
  { type: 'table', label: 'Data Table', icon: Table },
]

const tableData = [
  { protocol: 'Uniswap', tvl: '$5.23B', volume24h: '$1.85B', users: '5.2M' },
  { protocol: 'Aave', tvl: '$9.85B', volume24h: '$4.2B', users: '2.1M' },
  { protocol: 'Curve', tvl: '$3.45B', volume24h: '$12.45B', users: '890K' },
  { protocol: 'Lido', tvl: '$32.15B', volume24h: '$2.1B', users: '4.1M' },
]

export default function StudioPage() {
  const [dashboards, setDashboards] = useState<Dashboard[]>([])
  const [activeDashboard, setActiveDashboard] = useState<Dashboard | null>(null)
  const [showNewDashboard, setShowNewDashboard] = useState(false)
  const [newDashboardName, setNewDashboardName] = useState('')
  const [editingWidget, setEditingWidget] = useState<Widget | null>(null)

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
    setNewDashboardName('')
    setShowNewDashboard(false)
    setActiveDashboard(newDashboard)
  }

  const deleteDashboard = (id: string) => {
    const updatedDashboards = dashboards.filter(d => d.id !== id)
    setDashboards(updatedDashboards)
    if (activeDashboard?.id === id) {
      setActiveDashboard(null)
    }
  }

  const addWidget = (type: string) => {
    if (!activeDashboard) return
    
    const newWidget: Widget = {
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
  }

  const deleteWidget = (widgetId: string) => {
    if (!activeDashboard) return
    
    const updatedDashboard = {
      ...activeDashboard,
      widgets: activeDashboard.widgets.filter(w => w.id !== widgetId),
    }
    
    const updatedDashboards = dashboards.map(d =>
      d.id === activeDashboard.id ? updatedDashboard : d
    )
    
    setDashboards(updatedDashboards)
    setActiveDashboard(updatedDashboard)
  }

  const renderWidget = (widget: Widget) => {
    const commonProps = { width: '100%', height: 300, margin: { top: 5, right: 30, left: 0, bottom: 5 } }

    switch (widget.type) {
      case 'line_chart':
        return (
          <ResponsiveContainer {...commonProps}>
            <RechartsLineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,215,0,0.1)" />
              <XAxis stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a' }} />
              <Legend />
              <Line type="monotone" dataKey="uniswap" stroke="#FFD700" strokeWidth={2} />
              <Line type="monotone" dataKey="aave" stroke="#C9A227" strokeWidth={2} />
              <Line type="monotone" dataKey="curve" stroke="#f5a623" strokeWidth={2} />
            </RechartsLineChart>
          </ResponsiveContainer>
        )
      case 'bar_chart':
        return (
          <ResponsiveContainer {...commonProps}>
            <RechartsBarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,215,0,0.1)" />
              <XAxis stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a' }} />
              <Bar dataKey="revenue" fill="#FFD700" radius={[8, 8, 0, 0]} />
            </RechartsBarChart>
          </ResponsiveContainer>
        )
      case 'pie_chart':
        return (
          <ResponsiveContainer {...commonProps}>
            <RechartsPieChart>
              <Pie data={pieChartData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}%`} outerRadius={80} fill="#FFD700" dataKey="value">
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a' }} />
            </RechartsPieChart>
          </ResponsiveContainer>
        )
      case 'table':
        return (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="px-4 py-2 text-left text-foreground/70">Protocol</th>
                  <th className="px-4 py-2 text-left text-foreground/70">TVL</th>
                  <th className="px-4 py-2 text-left text-foreground/70">24h Volume</th>
                  <th className="px-4 py-2 text-left text-foreground/70">Users</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row) => (
                  <tr key={row.protocol} className="border-b border-border/50 hover:bg-primary/5">
                    <td className="px-4 py-2">{row.protocol}</td>
                    <td className="px-4 py-2 text-primary">{row.tvl}</td>
                    <td className="px-4 py-2 text-primary">{row.volume24h}</td>
                    <td className="px-4 py-2 text-foreground/70">{row.users}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      default:
        return <div className="flex items-center justify-center h-48 text-foreground/50">Chart placeholder</div>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg">Dashboards</h2>
            <button
              onClick={() => setShowNewDashboard(true)}
              className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
              title="Create new dashboard"
            >
              <Plus className="w-5 h-5 text-primary" />
            </button>
          </div>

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

          <div className="space-y-2">
            {dashboards.map((dashboard) => (
              <div
                key={dashboard.id}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors group ${
                  activeDashboard?.id === dashboard.id
                    ? 'bg-primary/20 border border-primary/30'
                    : 'hover:bg-secondary/50'
                }`}
                onClick={() => setActiveDashboard(dashboard)}
              >
                <div className="flex items-center gap-2 flex-1">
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
                Create your first dashboard
              </p>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeDashboard ? (
            <>
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">{activeDashboard.name}</h1>
                <button className="px-4 py-2 bg-primary text-black font-medium rounded-lg flex items-center gap-2 hover:shadow-lg transition-all">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>

              {/* Widget Toolbar */}
              <div className="glass rounded-xl p-4 mb-6">
                <p className="text-sm text-foreground/60 mb-3">Add Widget</p>
                <div className="flex flex-wrap gap-3">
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
                <div className="grid lg:grid-cols-2 gap-6">
                  {activeDashboard.widgets.map((widget) => (
                    <div key={widget.id} className="glass rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium">{widget.title}</h3>
                        <button
                          onClick={() => deleteWidget(widget.id)}
                          className="p-1 hover:bg-destructive/20 rounded transition-colors"
                        >
                          <X className="w-4 h-4 text-foreground/50" />
                        </button>
                      </div>
                      <div className="bg-secondary/20 rounded-lg p-4">
                        {renderWidget(widget)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass rounded-xl p-12 text-center">
                  <LayoutDashboard className="w-12 h-12 mx-auto mb-4 text-foreground/30" />
                  <h3 className="text-lg font-medium mb-2">Empty Dashboard</h3>
                  <p className="text-foreground/60">
                    Add widgets using the toolbar to build your custom dashboard with live charts
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <LayoutDashboard className="w-16 h-16 mx-auto mb-4 text-foreground/20" />
                <h2 className="text-xl font-bold mb-2">Welcome to Studio</h2>
                <p className="text-foreground/60 mb-6 max-w-md">
                  Create custom dashboards with interactive charts, tables, and real-time data visualizations
                </p>
                <button
                  onClick={() => setShowNewDashboard(true)}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-black font-bold rounded-xl hover:shadow-lg transition-all"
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
