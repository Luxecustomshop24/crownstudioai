"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, Zap, Brain, Target } from "lucide-react"

interface AnalyticsData {
  userStats: {
    created_at: string
    total_designs_created: number
    total_ai_generations: number
    plan: string
  }
  totalAIGenerations: number
  totalDesigns: number
  averageGenerationsPerDay: number
  insights: {
    userLevel: string
    mostUsedAIFeature: Record<string, number>
    designFrequency: number
  }
  recentActivity: {
    aiGenerations: any[]
    designs: any[]
  }
}

export function AnalyticsInsights() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const response = await fetch("/api/analytics/dashboard")
      if (response.ok) {
        const data = await response.json()
        setAnalytics(data.analytics)
      }
    } catch (error) {
      console.error("Failed to fetch analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="pb-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!analytics) return null

  const getUserLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const mostUsedFeature = Object.entries(analytics.insights.mostUsedAIFeature || {}).sort(([, a], [, b]) => b - a)[0]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-800">Total Designs</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{analytics.totalDesigns}</div>
            <p className="text-xs text-blue-600">{analytics.insights.designFrequency.toFixed(1)} per day average</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-800">AI Generations</CardTitle>
            <Brain className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{analytics.totalAIGenerations}</div>
            <p className="text-xs text-purple-600">{analytics.averageGenerationsPerDay.toFixed(1)} per day</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-800">User Level</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <Badge className={getUserLevelColor(analytics.insights.userLevel)}>
              {analytics.insights.userLevel.toUpperCase()}
            </Badge>
            <p className="text-xs text-green-600 mt-2">Based on activity patterns</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-800">Plan</CardTitle>
            <Zap className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900 capitalize">{analytics.userStats.plan}</div>
            <p className="text-xs text-orange-600">
              Member since {new Date(analytics.userStats.created_at).getFullYear()}
            </p>
          </CardContent>
        </Card>
      </div>

      {mostUsedFeature && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="w-5 h-5 mr-2 text-blue-600" />
              Usage Insights
            </CardTitle>
            <CardDescription>Your design and AI usage patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium">Most Used AI Feature</h4>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="outline" className="capitalize">
                    {mostUsedFeature[0].replace("_", " ")}
                  </Badge>
                  <span className="text-sm text-gray-600">({mostUsedFeature[1]} times)</span>
                </div>
              </div>

              {analytics.recentActivity.aiGenerations.length > 0 && (
                <div>
                  <h4 className="font-medium">Recent AI Activity</h4>
                  <div className="mt-2 space-y-1">
                    {analytics.recentActivity.aiGenerations.slice(0, 3).map((gen, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="capitalize">{gen.type.replace("_", " ")}</span>
                        <span className="text-gray-500">{new Date(gen.created_at).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
