import { NextRequest, NextResponse } from 'next/server';

// Dummy in-memory store for demo; replace with DB in production
const resetTokens: Record<string, string> = {};

export async function POST(req: NextRequest) {
    const { email } = await req.json();
    if (!email) {
        return NextResponse.json({ success: false, error: "Email is required." }, { status: 400 });
    }

    // Generate a reset token (in production, use a secure random string)
    const token = Math.random().toString(36).slice(2);
    resetTokens[email] = token;

    // Simulate sending email (replace with real email logic)
    console.log(`Send reset link: https://yourdomain.com/auth/reset-password?token=${token}&email=${encodeURIComponent(email)}`);

    // Always return success for security
    return NextResponse.json({ success: true });
}
