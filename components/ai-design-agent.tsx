"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Sparkles,
  Wand2,
  Palette,
  Layout,
  Type,
  ImageIcon,
  Loader2,
  Copy,
  CheckCircle,
  Lightbulb,
  Zap,
} from "lucide-react"
import { trackAIGeneration, trackFeatureUsage, trackError } from "@/components/analytics"

interface AIDesignAgentProps {
  onAddElement: (type: "text" | "image" | "shape") => void
  onApplyPalette?: (colors: any[]) => void
  onApplyContent?: (content: any) => void
}

interface DesignSuggestion {
  layout: {
    style: string
    arrangement: string
    hierarchy: string[]
  }
  colorPalette: Array<{
    color: string
    name: string
    usage: string
  }>
  typography: {
    primaryFont: string
    secondaryFont: string
    headlineSize: number
    bodySize: number
  }
  content: {
    headline: string
    subheadline: string
    bodyText: string
    cta: string
  }
  visualElements: Array<{
    type: string
    description: string
    position: string
  }>
  styleDirection: string
}

export function AIDesignAgent({ onAddElement, onApplyPalette, onApplyContent }: AIDesignAgentProps) {
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [suggestions, setSuggestions] = useState<DesignSuggestion | null>(null)
  const [contentType, setContentType] = useState("headline")
  const [contentContext, setContentContext] = useState("")
  const [contentStyle, setContentStyle] = useState("professional")
  const [isGeneratingContent, setIsGeneratingContent] = useState(false)
  const [generatedContent, setGeneratedContent] = useState("")
  const [colorPrompt, setColorPrompt] = useState("")
  const [colorMood, setColorMood] = useState("professional")
  const [isGeneratingColors, setIsGeneratingColors] = useState(false)
  const [generatedPalette, setGeneratedPalette] = useState<any[]>([])
  const [copiedColor, setCopiedColor] = useState<string | null>(null)

  const generateDesign = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setSuggestions(null)

    try {
      const response = await fetch("/api/ai/generate-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          designType: "general",
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSuggestions(data.suggestions)
        trackAIGeneration("design_suggestions", 1)
        trackFeatureUsage("ai_design_generation", "general")
      } else {
        trackError("ai_generation_failed", data.error, "design_generation")
        console.error("Design generation failed:", data.error)
      }
    } catch (error) {
      console.error("Error generating design:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateContent = async () => {
    if (!contentContext.trim()) return

    setIsGeneratingContent(true)
    setGeneratedContent("")

    try {
      const response = await fetch("/api/ai/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: contentType,
          context: contentContext.trim(),
          style: contentStyle,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setGeneratedContent(data.content)
        trackAIGeneration("content_generation", 1)
        trackFeatureUsage("ai_content_generation", contentType)
      } else {
        trackError("ai_generation_failed", data.error, "content_generation")
        console.error("Content generation failed:", data.error)
      }
    } catch (error) {
      console.error("Error generating content:", error)
    } finally {
      setIsGeneratingContent(false)
    }
  }

  const generateColorPalette = async () => {
    if (!colorPrompt.trim()) return

    setIsGeneratingColors(true)
    setGeneratedPalette([])

    try {
      const response = await fetch("/api/ai/color-palette", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: colorPrompt.trim(),
          mood: colorMood,
          colorCount: 5,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setGeneratedPalette(data.palette)
        trackAIGeneration("color_palette", 1)
        trackFeatureUsage("ai_color_generation", colorMood)
      } else {
        trackError("ai_generation_failed", data.error, "color_palette")
        console.error("Color palette generation failed:", data.error)
      }
    } catch (error) {
      console.error("Error generating palette:", error)
    } finally {
      setIsGeneratingColors(false)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedColor(text)
      setTimeout(() => setCopiedColor(null), 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  const applyDesignSuggestion = (elementType: string, suggestion: any) => {
    if (elementType === "text" && suggestions?.content) {
      onAddElement("text")
      // In a real implementation, you'd pass the content to the canvas
    } else if (elementType === "shape") {
      onAddElement("shape")
    } else if (elementType === "image") {
      onAddElement("image")
    }
  }

  const quickActions = [
    {
      icon: Layout,
      title: "Smart Layout",
      description: "AI-generated layouts",
      action: () => onAddElement("shape"),
    },
    {
      icon: Palette,
      title: "Color Harmony",
      description: "Intelligent color palettes",
      action: () => {},
    },
    {
      icon: Type,
      title: "Typography",
      description: "AI text optimization",
      action: () => onAddElement("text"),
    },
    {
      icon: ImageIcon,
      title: "Visual Assets",
      description: "Smart image suggestions",
      action: () => onAddElement("image"),
    },
  ]

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Sparkles className="w-5 h-5 text-purple-600" />
        <h3 className="font-semibold">AI Design Agent</h3>
        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
          <Zap className="w-3 h-3 mr-1" />
          Powered by xAI
        </Badge>
      </div>

      <Tabs defaultValue="design" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="design">Design</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="colors">Colors</TabsTrigger>
        </TabsList>

        <TabsContent value="design" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Describe Your Design Vision</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                placeholder="e.g., Create a modern social media post for a tech startup with blue and purple colors, featuring a clean layout with bold typography..."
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
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Design...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate Design Ideas
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {suggestions && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center">
                  <Lightbulb className="w-4 h-4 mr-2 text-yellow-500" />
                  AI Design Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Style Direction */}
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="text-sm font-medium text-blue-800 mb-1">Style Direction</h4>
                  <p className="text-sm text-blue-700">{suggestions.styleDirection}</p>
                </div>

                {/* Layout */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Layout Recommendation</h4>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.layout.hierarchy.map((element, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {element}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => applyDesignSuggestion("layout", suggestions.layout)}
                    className="text-xs"
                  >
                    Apply Layout
                  </Button>
                </div>

                {/* Typography */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Typography</h4>
                  <div className="text-xs space-y-1">
                    <p>
                      Primary: {suggestions.typography.primaryFont} ({suggestions.typography.headlineSize}px)
                    </p>
                    <p>
                      Secondary: {suggestions.typography.secondaryFont} ({suggestions.typography.bodySize}px)
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => applyDesignSuggestion("text", suggestions.typography)}
                    className="text-xs"
                  >
                    Apply Typography
                  </Button>
                </div>

                {/* Content Suggestions */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Content Ideas</h4>
                  <div className="space-y-2 text-xs">
                    <div>
                      <p className="font-medium">Headline:</p>
                      <p className="text-gray-600">"{suggestions.content.headline}"</p>
                    </div>
                    <div>
                      <p className="font-medium">CTA:</p>
                      <p className="text-gray-600">"{suggestions.content.cta}"</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => applyDesignSuggestion("text", suggestions.content)}
                    className="text-xs"
                  >
                    Use Content
                  </Button>
                </div>

                {/* Color Palette */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Color Palette</h4>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.colorPalette.map((color, index) => (
                      <div key={index} className="flex items-center space-x-1">
                        <div
                          className="w-6 h-6 rounded border border-gray-200 cursor-pointer"
                          style={{ backgroundColor: color.color }}
                          onClick={() => copyToClipboard(color.color)}
                          title={`${color.name} - ${color.usage}`}
                        />
                        <span className="text-xs text-gray-600">{color.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">AI Content Generator</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="content-type" className="text-xs">
                    Type
                  </Label>
                  <Select value={contentType} onValueChange={setContentType}>
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="headline">Headline</SelectItem>
                      <SelectItem value="description">Description</SelectItem>
                      <SelectItem value="cta">Call to Action</SelectItem>
                      <SelectItem value="social-caption">Social Caption</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="content-style" className="text-xs">
                    Style
                  </Label>
                  <Select value={contentStyle} onValueChange={setContentStyle}>
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="bold">Bold</SelectItem>
                      <SelectItem value="creative">Creative</SelectItem>
                      <SelectItem value="minimal">Minimal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="content-context" className="text-xs">
                  Context
                </Label>
                <Input
                  id="content-context"
                  placeholder="e.g., eco-friendly water bottle for athletes"
                  value={contentContext}
                  onChange={(e) => setContentContext(e.target.value)}
                  className="h-8"
                />
              </div>

              <Button
                onClick={generateContent}
                disabled={isGeneratingContent || !contentContext.trim()}
                className="w-full"
              >
                {isGeneratingContent ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Type className="w-4 h-4 mr-2" />
                    Generate Content
                  </>
                )}
              </Button>

              {generatedContent && (
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-green-800">Generated Content</h4>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(generatedContent)}
                      className="h-6 w-6 p-0"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                  <p className="text-sm text-green-700">{generatedContent}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="colors" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">AI Color Palette Generator</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="color-prompt" className="text-xs">
                  Describe Your Brand/Project
                </Label>
                <Input
                  id="color-prompt"
                  placeholder="e.g., modern fitness app, eco-friendly brand, luxury restaurant"
                  value={colorPrompt}
                  onChange={(e) => setColorPrompt(e.target.value)}
                  className="h-8"
                />
              </div>

              <div>
                <Label htmlFor="color-mood" className="text-xs">
                  Mood
                </Label>
                <Select value={colorMood} onValueChange={setColorMood}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="energetic">Energetic</SelectItem>
                    <SelectItem value="calming">Calming</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                    <SelectItem value="minimal">Minimal</SelectItem>
                    <SelectItem value="warm">Warm</SelectItem>
                    <SelectItem value="cool">Cool</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateColorPalette}
                disabled={isGeneratingColors || !colorPrompt.trim()}
                className="w-full"
              >
                {isGeneratingColors ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Palette...
                  </>
                ) : (
                  <>
                    <Palette className="w-4 h-4 mr-2" />
                    Generate Color Palette
                  </>
                )}
              </Button>

              {generatedPalette.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Generated Palette</h4>
                  <div className="space-y-2">
                    {generatedPalette.map((color, index) => (
                      <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                        <div
                          className="w-8 h-8 rounded border border-gray-200 cursor-pointer flex-shrink-0"
                          style={{ backgroundColor: color.hex }}
                          onClick={() => copyToClipboard(color.hex)}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <p className="text-sm font-medium">{color.name}</p>
                            <code
                              className="text-xs bg-white px-1 py-0.5 rounded cursor-pointer hover:bg-gray-100"
                              onClick={() => copyToClipboard(color.hex)}
                            >
                              {color.hex}
                            </code>
                            {copiedColor === color.hex && <CheckCircle className="w-3 h-3 text-green-500" />}
                          </div>
                          <p className="text-xs text-gray-600">{color.usage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {onApplyPalette && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onApplyPalette(generatedPalette)}
                      className="w-full"
                    >
                      Apply Palette to Design
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700">Quick AI Actions</h4>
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
              <p className="text-xs font-medium text-purple-800">Powered by xAI Grok</p>
              <p className="text-xs text-purple-700">
                Advanced AI model providing intelligent design suggestions, content generation, and color theory
                expertise.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
