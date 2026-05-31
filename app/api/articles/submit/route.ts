import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Parse request body
    const body = await request.json()
    const {
      title,
      excerpt,
      content,
      category,
      image_url,
      reading_time,
    } = body

    // Validate required fields
    if (!title || !excerpt || !content || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert article (will be unpublished by default for review)
    const { data: article, error: insertError } = await supabase
      .from('articles')
      .insert({
        title,
        excerpt,
        content,
        category,
        image_url: image_url || null,
        author_id: user.id,
        author_name: user.email || 'Anonymous',
        reading_time: reading_time || 5,
        published: false, // Requires admin approval
      })
      .select()
      .single()

    if (insertError) {
      return NextResponse.json(
        { error: insertError.message },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Article submitted for review',
      data: article,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit article' },
      { status: 500 }
    )
  }
}
