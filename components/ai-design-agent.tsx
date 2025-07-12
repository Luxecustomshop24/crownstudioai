"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, Wand2, Palette, Layout, Type, ImageIcon, Lightbulb, Target, MessageSquare, Zap } from "lucide-react"

interface CanvasElement {
  id: string
  type: "text" | "image" | "shape"
  x: number
  y: number
  width: number
  height: number
  content?: string
  src?: string
  color?: string
  backgroundColor?: string
  fontSize?: number
  fontFamily?: string
  rotation?: number
  opacity?: number
}

interface AIDesignAgentProps {
  onAddElement: (type: "text" | "image" | "shape") => void
  onAddElements: (elements: CanvasElement[]) => void
  currentElements: CanvasElement[]
}

interface DesignSuggestion {
  category: string
  suggestion: string
  priority: string
  elementId?: string
}

export function AIDesignAgent({ onAddElement, onAddElements, currentElements }: AIDesignAgentProps) {
  const [prompt, setPrompt] = useState("")
  const [designType, setDesignType] = useState("social-media")
  const [isGenerating, setIsGenerating] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isGeneratingContent, setIsGeneratingContent] = useState(false)

  const [suggestions, setSuggestions] = useState<string[]>([])
  const [colorPalette, setColorPalette] = useState<string[]>([])
  const [improvements, setImprovements] = useState<DesignSuggestion[]>([])
  const [overallScore, setOverallScore] = useState<number | null>(null)

  const [contentType, setContentType] = useState("headline")
  const [contentTopic, setContentTopic] = useState("")
  const [contentTone, setContentTone] = useState("professional")
  const [generatedContent, setGeneratedContent] = useState("")

  const generateDesign = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setSuggestions([])
    setColorPalette([])

    try {
      const response = await fetch("/api/generate-design", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          designType,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate design")
      }

      const data = await response.json()

      setSuggestions(data.suggestions || [])
      setColorPalette(data.colorPalette || [])

      // Add generated elements to canvas
      if (data.elements && data.elements.length > 0) {
        const elementsWithIds = data.elements.map((el: any, index: number) => ({
          ...el,
          id: `ai-element-${Date.now()}-${index}`,
        }))
        onAddElements(elementsWithIds)
      }
    } catch (error) {
      console.error("Design generation failed:", error)
      setSuggestions(["Failed to generate design. Please try again."])
    } finally {
      setIsGenerating(false)
    }
  }

  const analyzeDesign = async () => {
    if (currentElements.length === 0) {
      setImprovements([
        {
          category: "general",
          suggestion: "Add some elements to your design first, then I can analyze it!",
          priority: "high",
        },
      ])
      return
    }

    setIsAnalyzing(true)
    setImprovements([])
    setOverallScore(null)

    try {
      const response = await fetch("/api/suggest-improvements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          elements: currentElements,
          designGoal: designType,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze design")
      }

      const data = await response.json()

      setImprovements(data.improvements || [])
      setOverallScore(data.overallScore)
      if (data.colorSuggestions) {
        setColorPalette(data.colorSuggestions)
      }
    } catch (error) {
      console.error("Design analysis failed:", error)
      setImprovements([
        {
          category: "error",
          suggestion: "Failed to analyze design. Please try again.",
          priority: "low",
        },
      ])
    } finally {
      setIsAnalyzing(false)
    }
  }

  const generateContent = async () => {
    if (!contentTopic.trim()) return

    setIsGeneratingContent(true)
    setGeneratedContent("")

    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contentType,
          topic: contentTopic.trim(),
          tone: contentTone,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate content")
      }

      const data = await response.json()
      setGeneratedContent(data.content || "")
    } catch (error) {
      console.error("Content generation failed:", error)
      setGeneratedContent("Failed to generate content. Please try again.")
    } finally {
      setIsGeneratingContent(false)
    }
  }

  const addContentAsText = () => {
    if (generatedContent) {
      onAddElement("text")
      // Note: In a real implementation, you'd pass the content to the element
    }
  }

  const quickActions = [
    {
      icon: Layout,
      title: "Smart Layout",
      description: "Generate balanced layouts",
      action: () => {
        setPrompt("Create a modern, balanced layout with proper spacing and visual hierarchy")
        setDesignType("layout")
      },
    },
    {
      icon: Palette,
      title: "Color Harmony",
      description: "Suggest color palettes",
      action: () => {
        setPrompt("Suggest a harmonious color palette with good contrast and modern appeal")
        setDesignType("color-palette")
      },
    },
    {
      icon: Type,
      title: "Typography",
      description: "Optimize text hierarchy",
      action: () => {
        setPrompt("Create a typography system with clear hierarchy and readable fonts")
        setDesignType("typography")
      },
    },
    {
      icon: ImageIcon,
      title: "Visual Assets",
      description: "Generate images & icons",
      action: () => {
        setPrompt("Add complementary visual elements and icons to enhance the design")
        setDesignType("visual-elements")
      },
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50"
      case "medium":
        return "text-yellow-600 bg-yellow-50"
      case "low":
        return "text-green-600 bg-green-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Sparkles className="w-5 h-5 text-purple-600" />
        <h3 className="font-semibold">AI Design Agent</h3>
        <Badge variant="secondary" className="text-xs bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700">
          xAI Powered
        </Badge>
      </div>

      <Tabs defaultValue="generate" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="generate" className="text-xs">
            Generate
          </TabsTrigger>
          <TabsTrigger value="analyze" className="text-xs">
            Analyze
          </TabsTrigger>
          <TabsTrigger value="content" className="text-xs">
            Content
          </TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center">
                <Wand2 className="w-4 h-4 mr-2" />
                Design Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="designType" className="text-xs">
                  Design Type
                </Label>
                <Select value={designType} onValueChange={setDesignType}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="social-media">Social Media Post</SelectItem>
                    <SelectItem value="presentation">Presentation Slide</SelectItem>
                    <SelectItem value="poster">Poster/Flyer</SelectItem>
                    <SelectItem value="logo">Logo Design</SelectItem>
                    <SelectItem value="web-banner">Web Banner</SelectItem>
                    <SelectItem value="infographic">Infographic</SelectItem>
                    <SelectItem value="business-card">Business Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Textarea
                placeholder="e.g., Create a modern social media post for a tech startup with blue and purple colors, featuring a bold headline and clean layout..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[80px]"
              />

              <Button
                onClick={generateDesign}
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate Design
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {suggestions.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  AI Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="p-2 bg-purple-50 rounded-lg text-sm cursor-pointer hover:bg-purple-100 transition-colors"
                    >
                      {suggestion}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {colorPalette.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center">
                  <Palette className="w-4 h-4 mr-2" />
                  Color Palette
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-2">
                  {colorPalette.map((color, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analyze" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center">
                <Target className="w-4 h-4 mr-2" />
                Design Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-gray-600">Get AI-powered feedback on your current design</p>
              <Button
                onClick={analyzeDesign}
                disabled={isAnalyzing}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                {isAnalyzing ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Target className="w-4 h-4 mr-2" />
                    Analyze Design
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {overallScore !== null && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Design Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="text-2xl font-bold text-blue-600">{overallScore}/10</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${overallScore * 10}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {improvements.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Improvement Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {improvements.map((improvement, index) => (
                    <div key={index} className={`p-2 rounded-lg text-sm ${getPriorityColor(improvement.priority)}`}>
                      <div className="font-medium capitalize">{improvement.category}</div>
                      <div className="text-xs mt-1">{improvement.suggestion}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center">
                <MessageSquare className="w-4 h-4 mr-2" />
                Content Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="contentType" className="text-xs">
                  Content Type
                </Label>
                <Select value={contentType} onValueChange={setContentType}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="headline">Headline</SelectItem>
                    <SelectItem value="subheading">Subheading</SelectItem>
                    <SelectItem value="body">Body Text</SelectItem>
                    <SelectItem value="cta">Call to Action</SelectItem>
                    <SelectItem value="tagline">Tagline</SelectItem>
                    <SelectItem value="description">Description</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="contentTone" className="text-xs">
                  Tone
                </Label>
                <Select value={contentTone} onValueChange={setContentTone}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                    <SelectItem value="elegant">Elegant</SelectItem>
                    <SelectItem value="playful">Playful</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Input
                placeholder="Topic or subject..."
                value={contentTopic}
                onChange={(e) => setContentTopic(e.target.value)}
                className="h-8"
              />

              <Button
                onClick={generateContent}
                disabled={isGeneratingContent || !contentTopic.trim()}
                className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
              >
                {isGeneratingContent ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Generate Content
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {generatedContent && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Generated Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-lg text-sm">{generatedContent}</div>
                <Button onClick={addContentAsText} size="sm" className="w-full">
                  <Type className="w-4 h-4 mr-2" />
                  Add as Text Element
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={action.action}
              className="h-auto p-3 flex flex-col items-center space-y-1"
            >
              <action.icon className="w-4 h-4" />
              <span className="text-xs font-medium">{action.title}</span>
            </Button>
          ))}
        </div>
      </div>

      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-3">
          <div className="flex items-start space-x-2">
            <Sparkles className="w-4 h-4 text-purple-600 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-purple-800">AI-Powered</p>
              <p className="text-xs text-purple-700">
                Using xAI's Grok-3 for intelligent design assistance and content generation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
