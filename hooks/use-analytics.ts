"use client"

import { useEffect, useCallback } from "react"
import { usePathname, useRouter } from "next/navigation"
import { trackEvent, trackConversion, trackUserProperty, trackFeatureUsage, trackError } from "@/components/analytics"

interface UseAnalyticsOptions {
  userId?: string
  userPlan?: string
  userTokens?: number
}

export function useAnalytics({ userId, userPlan, userTokens }: UseAnalyticsOptions = {}) {
  const pathname = usePathname()
  const router = useRouter()

  // Set user properties when they change
  useEffect(() => {
    if (userId && userPlan) {
      trackUserProperty({
        user_id: userId,
        subscription_plan: userPlan,
        tokens_remaining: userTokens || 0,
        user_type: userPlan === "trial" ? "trial_user" : "paid_user",
      })
    }
  }, [userId, userPlan, userTokens])

  // Track page views
  useEffect(() => {
    trackEvent("page_view", {
      page_path: pathname,
      page_title: document.title,
    })
  }, [pathname])

  // Track session duration
  useEffect(() => {
    const sessionStart = Date.now()

    const handleBeforeUnload = () => {
      const sessionDuration = Date.now() - sessionStart
      trackEvent("session_duration", {
        duration_ms: sessionDuration,
        duration_minutes: Math.round(sessionDuration / 60000),
        page_path: pathname,
      })
    }

    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => window.removeEventListener("beforeunload", handleBeforeUnload)
  }, [pathname])

  // Tracking functions
  const trackButtonClick = useCallback(
    (buttonName: string, context?: string) => {
      trackEvent("button_click", {
        button_name: buttonName,
        context: context || pathname,
        event_label: `button_${buttonName}`,
      })
    },
    [pathname],
  )

  const trackFormSubmission = useCallback((formName: string, success: boolean, error?: string) => {
    if (success) {
      trackConversion("form_submit", {
        form_name: formName,
        event_label: `form_${formName}_success`,
      })
    } else {
      trackError("form_submission_failed", error || "Unknown error", formName)
    }
  }, [])

  const trackEngagement = useCallback(
    (action: string, value?: number) => {
      trackEvent("engagement", {
        action,
        value: value || 1,
        page_path: pathname,
        event_label: `engagement_${action}`,
      })
    },
    [pathname],
  )

  const trackConversionFunnel = useCallback(
    (step: string, data?: Record<string, any>) => {
      trackEvent("funnel_step", {
        step,
        page_path: pathname,
        ...data,
        event_label: `funnel_${step}`,
      })
    },
    [pathname],
  )

  return {
    trackButtonClick,
    trackFormSubmission,
    trackEngagement,
    trackConversionFunnel,
    trackFeatureUsage: useCallback(
      (feature: string, context?: string) => {
        trackFeatureUsage(feature, context || pathname)
      },
      [pathname],
    ),
  }
}
