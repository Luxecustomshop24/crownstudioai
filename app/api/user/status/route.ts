import { createClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"

function getSupabaseClient() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!supabaseUrl || !supabaseKey) {
        throw new Error("Supabase environment variables are required")
    }
    return createClient(supabaseUrl, supabaseKey)
}

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json()
        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 })
        }
        const supabase = getSupabaseClient()
        const { data: user, error } = await supabase.from("users").select("tokens, plan").eq("email", email).single()
        if (error || !user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 })
        }
        return NextResponse.json({ tokens: user.tokens, plan: user.plan })
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
