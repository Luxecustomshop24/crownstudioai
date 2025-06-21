import { createClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    return null
  }

  return createClient(supabaseUrl, supabaseKey)
}

async function getUserFromToken(request: NextRequest) {
  const supabase = getSupabaseClient()
  if (!supabase) return null

  const token = request.cookies.get("auth-token")?.value
  if (!token) return null

  try {
    if (!process.env.JWT_SECRET) return null
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as { userId: string }
    const { data: user } = await supabase.from("users").select("*").eq("id", decoded.userId).single()
    return user
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const supabase = getSupabaseClient()
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 })
  }

  const user = await getUserFromToken(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return NextResponse.json({ tokens: user.tokens, plan: user.plan })
}

export async function POST(request: NextRequest) {
  const supabase = getSupabaseClient()
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 })
  }

  const user = await getUserFromToken(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { action } = await request.json()

  if (action === "consume") {
    if (user.tokens <= 0 && user.plan === "trial") {
      return NextResponse.json({ error: "No tokens remaining. Please upgrade your plan." }, { status: 403 })
    }

    // Only consume tokens for trial users
    if (user.plan === "trial") {
      const { error } = await supabase
        .from("users")
        .update({ tokens: user.tokens - 1 })
        .eq("id", user.id)

      if (error) {
        return NextResponse.json({ error: "Failed to consume token" }, { status: 500 })
      }

      return NextResponse.json({ tokens: user.tokens - 1, consumed: true })
    }

    return NextResponse.json({ tokens: user.tokens, consumed: false })
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 })
}
