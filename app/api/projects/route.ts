import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: projects, error } = await supabase
      .from('projects')
      .select('*')
      .eq('approved', true)
      .order('revenue', { ascending: false })
      .limit(20)

    if (error) throw error

    return NextResponse.json({ projects })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}
