"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Zap, Crown, Sparkles } from "lucide-react"
import { trackTokenDepletion, trackEvent } from "@/components/analytics"

interface TokenDisplayProps {
  onUpgrade?: () => void
}

export function TokenDisplay({ onUpgrade }: TokenDisplayProps) {
  const [tokens, setTokens] = useState<number | null>(null)
  const [plan, setPlan] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchTokens()
  }, [])

  const fetchTokens = async () => {
    try {
      const response = await fetch("/api/user/tokens")
      if (response.ok) {
        const data = await response.json()
        setTokens(data.tokens)
        setPlan(data.plan)

        // Track low token events for conversion optimization
        if (data.plan === "trial") {
          trackTokenDepletion(data.tokens, data.plan)
        }
      }
    } catch (error) {
      console.error("Failed to fetch tokens:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <Badge variant="outline" className="bg-white/10 border-white/20 text-white">
        <Sparkles className="w-4 h-4 mr-1 animate-spin" />
        Loading...
      </Badge>
    )
  }

  if (plan === "pro") {
    return (
      <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <Zap className="w-4 h-4 mr-1" />
        Pro - Unlimited
      </Badge>
    )
  }

  if (plan === "platinum") {
    return (
      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <Crown className="w-4 h-4 mr-1" />
        Platinum - Unlimited
      </Badge>
    )
  }

  return (
    <div className="flex items-center space-x-2">
      <Badge
        variant={tokens && tokens > 0 ? "default" : "destructive"}
        className={tokens && tokens > 0 ? "bg-green-600 text-white" : "bg-red-600 text-white"}
      >
        <Zap className="w-4 h-4 mr-1" />
        {tokens} Tokens
      </Badge>
      {tokens !== null && tokens <= 2 && (
        <Button
          size="sm"
          onClick={() => {
            trackEvent("upgrade_prompt_click", {
              tokens_remaining: tokens,
              location: "token_display",
              urgency: tokens <= 2 ? "high" : "medium",
            })
            if (onUpgrade) onUpgrade()
          }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-xs"
        >
          Upgrade
        </Button>
      )}
    </div>
  )
}
