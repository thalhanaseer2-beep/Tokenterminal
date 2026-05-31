import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: projects, error } = await supabase
      .from('projects')
      .select('revenue, fees, volume, change_percent')
      .eq('approved', true)

    if (error) throw error

    const stats = {
      totalProjects: projects?.length || 0,
      totalChains: 15,
      totalVolume: projects?.reduce((sum, p) => sum + (p.volume || 0), 0) || 0,
      totalFees: projects?.reduce((sum, p) => sum + (p.fees || 0), 0) || 0,
      totalRevenue: projects?.reduce((sum, p) => sum + (p.revenue || 0), 0) || 0,
    }

    return NextResponse.json(stats)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
