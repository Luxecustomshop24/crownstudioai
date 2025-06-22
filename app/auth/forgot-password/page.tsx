"use client"

import { useState, FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail } from "lucide-react"

/**
 * Renders the Forgot Password page, allowing users to request a password reset link via email.
 *
 * This component displays a form where users can enter their email address to receive a password reset link.
 * It handles form submission, displays loading and error states, and shows a confirmation message when the reset link is sent.
 *
 * @component
 * @returns {JSX.Element} The Forgot Password page UI.
 *
 * @example
 * ```tsx
 * <ForgotPasswordPage />
 * ```
 */
export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("")
    const [sent, setSent] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        setLoading(true)
        try {
            const res = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            })
            let data: { success?: boolean; error?: string } = {}
            try {
                data = await res.json()
            } catch {
                // If response is not JSON, keep data as empty object
            }
            if (!res.ok) {
                setError(data.error || "Failed to send reset link.")
                return
            }
            if (data.success) setSent(true)
            else setError(data.error || "Failed to send reset link.")
        } catch (err) {
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 p-4">
            <Card className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-500/30 relative">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold text-white">Forgot Password?</CardTitle>
                </CardHeader>
                <CardContent>
                    {sent ? (
                        <div className="text-green-400 text-center">Check your email for a reset link.</div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-white font-medium">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-yellow-500" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="your@email.com"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        className="pl-10 bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500"
                                        required
                                    />
                                </div>
                            </div>
                            {error && <div className="text-red-400 text-sm">{error}</div>}
                            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold py-3">
                                {loading ? "Sending..." : "Send Reset Link"}
                            </Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
