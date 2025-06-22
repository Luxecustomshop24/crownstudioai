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
        const { error } = await supabase.from("users").update({ plan: "pro" }).eq("email", email)
        if (error) {
            return NextResponse.json({ error: "Failed to upgrade user" }, { status: 500 })
        }
        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}
