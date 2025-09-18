import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { user_id, user_email, first_name, last_name } = body

  const { error } = await supabase
    .from('user_profiles')
    .insert([
      {
        user_id,
        user_email,
        first_name,
        last_name,
        user_time: new Date().toISOString(),
      }
    ] as any)

  if (error) {
    console.error('Supabase insert error:', error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}