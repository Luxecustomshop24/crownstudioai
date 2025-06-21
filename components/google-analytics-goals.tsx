"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// Define conversion goals for Crown Studio AI
export const CROWN_STUDIO_GOALS = {
  SIGNUP: "signup_conversion",
  FIRST_DESIGN: "first_design_milestone",
  AI_GENERATION: "ai_usage_milestone",
  UPGRADE_TO_PRO: "pro_upgrade_conversion",
  UPGRADE_TO_PLATINUM: "platinum_upgrade_conversion",
  DESIGN_EXPORT: "export_value_realization",
  TOKEN_DEPLETION: "monetization_opportunity",
} as const

interface GoogleAnalyticsGoalsProps {
  userId?: string
  userPlan?: string
}

export function GoogleAnalyticsGoals({ userId, userPlan }: GoogleAnalyticsGoalsProps) {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window !== "undefined" && window.gtag) {
      // Set up goal tracking based on current page
      const setupGoalTracking = () => {
        // Configure goal tracking for specific pages
        if (pathname === "/auth/signup") {
          // Track signup page visits for funnel analysis
          window.gtag("event", "page_view", {
            page_title: "Crown Studio AI - Sign Up",
            page_location: window.location.href,
            custom_parameter_1: "signup_funnel",
          })
        }

        if (pathname === "/editor") {
          // Track editor access (engaged user)
          window.gtag("event", "engaged_user", {
            engagement_time_msec: 1000,
            event_category: "engagement",
            custom_parameter_1: userPlan || "unknown",
          })
        }

        // Set up conversion tracking for specific user actions
        if (userId && userPlan) {
          window.gtag("config", "G-GTTDEJXQGT", {
            user_id: userId,
            custom_parameter_2: userPlan,
          })
        }
      }

      setupGoalTracking()
    }
  }, [pathname, userId, userPlan])

  return null
}

// Goal tracking functions
export const trackGoal = (goalName: string, value?: number, additionalData?: Record<string, any>) => {
  if (typeof window !== "undefined" && window.gtag) {
    try {
      window.gtag("event", goalName, {
        event_category: "goal_completion",
        value: value || 1,
        currency: "USD",
        ...additionalData,
      })
    } catch (error) {
      console.warn("Goal tracking error:", error)
    }
  }
}

// Specific goal tracking for Crown Studio AI business metrics
export const crownStudioGoals = {
  // Core business goals
  signupCompleted: () => trackGoal(CROWN_STUDIO_GOALS.SIGNUP, 10), // Assign $10 value to signups
  firstDesignCreated: () => trackGoal(CROWN_STUDIO_GOALS.FIRST_DESIGN, 25), // Higher value for engaged users
  aiGenerationUsed: (tokensUsed: number) => trackGoal(CROWN_STUDIO_GOALS.AI_GENERATION, tokensUsed * 0.1),

  // Revenue goals
  upgradeToProCompleted: () => trackGoal(CROWN_STUDIO_GOALS.UPGRADE_TO_PRO, 9.99),
  upgradeToPlatinumCompleted: () => trackGoal(CROWN_STUDIO_GOALS.UPGRADE_TO_PLATINUM, 100),

  // Value realization goals
  designExported: (format: string) => trackGoal(CROWN_STUDIO_GOALS.DESIGN_EXPORT, 5, { export_format: format }),

  // Monetization opportunity tracking
  tokenLimitReached: (remainingTokens: number) =>
    trackGoal(CROWN_STUDIO_GOALS.TOKEN_DEPLETION, 50, { remaining_tokens: remainingTokens }),
}
