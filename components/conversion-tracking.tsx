"use client"

import { useEffect } from "react"
import { trackEvent, trackConversion, trackUserProperty } from "@/components/analytics"

interface ConversionTrackingProps {
  userId?: string
  userPlan?: string
  tokensRemaining?: number
}

export function ConversionTracking({ userId, userPlan, tokensRemaining }: ConversionTrackingProps) {
  useEffect(() => {
    // Set up enhanced conversion tracking
    if (typeof window !== "undefined" && window.gtag) {
      // Configure enhanced conversions
      window.gtag("config", "G-GTTDEJXQGT", {
        allow_enhanced_conversions: true,
        custom_map: {
          custom_parameter_1: "user_type",
          custom_parameter_2: "subscription_plan",
          custom_parameter_3: "tokens_remaining",
        },
      })

      // Track user properties for better segmentation
      if (userId && userPlan) {
        trackUserProperty({
          user_id: userId,
          subscription_plan: userPlan,
          tokens_remaining: tokensRemaining || 0,
          user_type: userPlan === "trial" ? "trial_user" : "paid_user",
        })
      }
    }
  }, [userId, userPlan, tokensRemaining])

  return null
}

// Specific Crown Studio AI conversion events
export const trackCrownStudioConversions = {
  // Track when user signs up
  signup: (plan: string, source?: string) => {
    trackConversion("sign_up", {
      currency: "USD",
      value: plan === "pro" ? 9.99 : plan === "platinum" ? 100 : 0,
      custom_parameter_1: "new_user",
      custom_parameter_2: plan,
      source: source || "direct",
      event_label: `signup_${plan}`,
    })
  },

  // Track when user creates first design
  firstDesign: () => {
    trackConversion("first_design_created", {
      event_category: "engagement",
      event_label: "first_design_milestone",
      value: 1,
    })
  },

  // Track when user uses AI features
  aiUsage: (featureType: string, tokensUsed: number) => {
    trackEvent("ai_feature_used", {
      feature_type: featureType,
      tokens_consumed: tokensUsed,
      event_category: "ai_engagement",
      event_label: `ai_${featureType}`,
      value: tokensUsed,
    })
  },

  // Track upgrade events
  upgrade: (fromPlan: string, toPlan: string, amount: number) => {
    trackConversion("purchase", {
      transaction_id: `upgrade_${Date.now()}`,
      value: amount,
      currency: "USD",
      items: [
        {
          item_id: `crown_studio_${toPlan}`,
          item_name: `Crown Studio AI ${toPlan.charAt(0).toUpperCase() + toPlan.slice(1)} Plan`,
          category: "subscription",
          quantity: 1,
          price: amount,
        },
      ],
      custom_parameter_1: "paid_user",
      custom_parameter_2: toPlan,
      event_label: `upgrade_${fromPlan}_to_${toPlan}`,
    })
  },

  // Track when trial users hit token limits (conversion opportunity)
  tokenDepletion: (remainingTokens: number) => {
    trackEvent("token_limit_reached", {
      remaining_tokens: remainingTokens,
      event_category: "monetization_funnel",
      event_label: `tokens_${remainingTokens}`,
      value: remainingTokens,
    })
  },

  // Track design exports (value indicator)
  export: (format: string, isPaid: boolean) => {
    trackEvent("design_exported", {
      export_format: format,
      user_type: isPaid ? "paid" : "trial",
      event_category: "value_realization",
      event_label: `export_${format}`,
      value: 1,
    })
  },
}
