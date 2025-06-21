"use client"

import { useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import Script from "next/script"

declare global {
  interface Window {
    gtag: (command: string, targetId: string, config?: Record<string, any>) => void
    dataLayer: any[]
  }
}

interface AnalyticsProps {
  GA_MEASUREMENT_ID?: string
}

export function Analytics({ GA_MEASUREMENT_ID = "G-GTTDEJXQGT" }: AnalyticsProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return

    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "")

    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: url,
      custom_map: {
        custom_parameter_1: "user_type",
        custom_parameter_2: "subscription_plan",
        custom_parameter_3: "tokens_remaining",
      },
    })
  }, [pathname, searchParams, GA_MEASUREMENT_ID])

  if (!GA_MEASUREMENT_ID) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
            custom_map: {
              'custom_parameter_1': 'user_type',
              'custom_parameter_2': 'subscription_plan',
              'custom_parameter_3': 'tokens_remaining'
            },
            // Enhanced measurement for better tracking
            enhanced_measurement: {
              scrolls: true,
              outbound_clicks: true,
              site_search: true,
              video_engagement: true,
              file_downloads: true
            }
          });
        `}
      </Script>
    </>
  )
}

// Analytics event tracking functions with safety checks
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== "undefined" && window.gtag && typeof window.gtag === "function") {
    try {
      window.gtag("event", eventName, {
        event_category: "engagement",
        event_label: parameters?.label || "",
        value: parameters?.value || 0,
        ...parameters,
      })
    } catch (error) {
      console.warn("Analytics tracking error:", error)
    }
  }
}

export const trackConversion = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== "undefined" && window.gtag && typeof window.gtag === "function") {
    try {
      window.gtag("event", eventName, {
        event_category: "conversion",
        currency: "USD",
        ...parameters,
      })
    } catch (error) {
      console.warn("Analytics tracking error:", error)
    }
  }
}

export const trackUserProperty = (properties: Record<string, any>) => {
  if (typeof window !== "undefined" && window.gtag && typeof window.gtag === "function") {
    try {
      window.gtag("config", "G-GTTDEJXQGT", {
        user_properties: properties,
      })
    } catch (error) {
      console.warn("Analytics tracking error:", error)
    }
  }
}

// Specific tracking functions for Crown Studio AI
export const trackSignup = (method: string, plan: string) => {
  trackConversion("sign_up", {
    method,
    custom_parameter_1: "new_user",
    custom_parameter_2: plan,
    event_label: `signup_${method}_${plan}`,
  })
}

export const trackLogin = (method: string) => {
  trackEvent("login", {
    method,
    event_category: "authentication",
    event_label: `login_${method}`,
  })
}

export const trackDesignCreated = (designType: string, isAI: boolean) => {
  trackEvent("design_created", {
    design_type: designType,
    creation_method: isAI ? "ai_generated" : "manual",
    event_category: "design",
    event_label: `design_${designType}_${isAI ? "ai" : "manual"}`,
    value: 1,
  })
}

export const trackAIGeneration = (generationType: string, tokensUsed: number) => {
  trackEvent("ai_generation", {
    generation_type: generationType,
    tokens_used: tokensUsed,
    event_category: "ai_usage",
    event_label: `ai_${generationType}`,
    value: tokensUsed,
  })
}

export const trackUpgrade = (fromPlan: string, toPlan: string, price: number) => {
  trackConversion("purchase", {
    transaction_id: `upgrade_${Date.now()}`,
    value: price,
    currency: "USD",
    items: [
      {
        item_id: `plan_${toPlan}`,
        item_name: `${toPlan.charAt(0).toUpperCase() + toPlan.slice(1)} Plan`,
        category: "subscription",
        quantity: 1,
        price: price,
      },
    ],
    custom_parameter_1: "paid_user",
    custom_parameter_2: toPlan,
    event_label: `upgrade_${fromPlan}_to_${toPlan}`,
  })
}

export const trackExport = (format: string, designType: string) => {
  trackEvent("export_design", {
    export_format: format,
    design_type: designType,
    event_category: "design",
    event_label: `export_${format}_${designType}`,
    value: 1,
  })
}

export const trackFeatureUsage = (feature: string, context?: string) => {
  trackEvent("feature_usage", {
    feature_name: feature,
    context: context || "",
    event_category: "engagement",
    event_label: `feature_${feature}`,
    value: 1,
  })
}

export const trackTokenDepletion = (remainingTokens: number, plan: string) => {
  if (remainingTokens <= 2) {
    trackEvent("low_tokens", {
      remaining_tokens: remainingTokens,
      user_plan: plan,
      event_category: "monetization",
      event_label: `low_tokens_${plan}_${remainingTokens}`,
      value: remainingTokens,
    })
  }
}

export const trackError = (errorType: string, errorMessage: string, context?: string) => {
  trackEvent("error_occurred", {
    error_type: errorType,
    error_message: errorMessage.substring(0, 100), // Limit message length
    context: context || "",
    event_category: "error",
    event_label: `error_${errorType}`,
  })
}
