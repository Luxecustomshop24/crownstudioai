"use client"

import React, { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const ResetPasswordPage: React.FC = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [password, setPassword] = useState("")
    const [confirm, setConfirm] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    const token = searchParams.get("token")
    const email = searchParams.get("email")

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        if (password.length < 6) return setError("Password must be at least 6 characters.")
        if (password !== confirm) return setError("Passwords do not match.")
        setLoading(true)
        try {
            const res = await fetch("/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, token, password }),
            })
            const data = await res.json()
            if (data.success) setSuccess(true)
            else setError(data.error || "Failed to reset password.")
        } catch {
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 p-4">
            <Card className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-500/30 relative">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold text-white">Reset Password</CardTitle>
                </CardHeader>
                <CardContent>
                    {success ? (
                        <div className="text-green-400 text-center">Password reset! You can now sign in.</div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-white font-medium">New Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm" className="text-white font-medium">Confirm Password</Label>
                                <Input
                                    id="confirm"
                                    type="password"
                                    value={confirm}
                                    onChange={e => setConfirm(e.target.value)}
                                    className="bg-black/20 border-yellow-500/30 text-white placeholder:text-gray-400 focus:border-yellow-500"
                                    required
                                />
                            </div>
                            {error && <div className="text-red-400 text-sm">{error}</div>}
                            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold py-3">
                                {loading ? "Resetting..." : "Reset Password"}
                            </Button>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}

export default ResetPasswordPage
