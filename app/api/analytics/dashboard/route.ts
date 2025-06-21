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

  try {
    // Get user analytics data
    const { data: userStats } = await supabase
      .from("users")
      .select("created_at, total_designs_created, total_ai_generations, plan")
      .eq("id", user.id)
      .single()

    const { data: aiGenerations } = await supabase
      .from("ai_generations")
      .select("type, created_at, tokens_consumed")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50)

    const { data: designs } = await supabase
      .from("designs")
      .select("created_at, design_type, is_template")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50)

    // Calculate usage statistics
    const totalAIGenerations = aiGenerations?.length || 0
    const totalDesigns = designs?.length || 0
    const averageGenerationsPerDay = totalAIGenerations / 30 // Last 30 days approximation

    // Generate insights
    const insights = {
      userLevel: totalDesigns < 5 ? "beginner" : totalDesigns < 20 ? "intermediate" : "advanced",
      mostUsedAIFeature: aiGenerations?.reduce(
        (acc, gen) => {
          acc[gen.type] = (acc[gen.type] || 0) + 1
          return acc
        },
        {} as Record<string, number>,
      ),
      designFrequency:
        totalDesigns /
        Math.max(1, Math.ceil((Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24))),
    }

    return NextResponse.json({
      success: true,
      analytics: {
        userStats,
        totalAIGenerations,
        totalDesigns,
        averageGenerationsPerDay,
        insights,
        recentActivity: {
          aiGenerations: aiGenerations?.slice(0, 10),
          designs: designs?.slice(0, 10),
        },
      },
    })
  } catch (error) {
    console.error("Analytics dashboard error:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
