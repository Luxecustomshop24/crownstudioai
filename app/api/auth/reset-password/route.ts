import { NextRequest, NextResponse } from "next/server"

// Dummy in-memory store for demo; replace with DB in production
const resetTokens: Record<string, string> = {}
const userPasswords: Record<string, string> = {}

export async function POST(req: NextRequest) {
    const { email, token, password } = await req.json()
    if (!email || !token || !password) {
        return NextResponse.json({ success: false, error: "Missing fields." }, { status: 400 })
    }
    // Validate token
    if (resetTokens[email] !== token) {
        return NextResponse.json({ success: false, error: "Invalid or expired token." }, { status: 400 })
    }
    // Update password (in production, hash password and update DB)
    userPasswords[email] = password
    delete resetTokens[email]
    return NextResponse.json({ success: true })
}
