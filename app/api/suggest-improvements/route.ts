import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { type NextRequest, NextResponse } from "next/server"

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

export async function POST(request: NextRequest) {
  try {
    const { elements, designGoal } = await request.json()

    if (!elements || !Array.isArray(elements)) {
      return NextResponse.json({ error: "Elements array is required" }, { status: 400 })
    }

    const systemPrompt = `You are a professional design critic and consultant. Analyze the current design elements and provide specific, actionable improvement suggestions.

Current design elements: ${JSON.stringify(elements)}
Design goal: ${designGoal || "general improvement"}

Provide your response as a JSON object with this structure:
{
  "overallScore": number (1-10),
  "improvements": [
    {
      "category": "typography|layout|color|spacing|hierarchy",
      "suggestion": "specific improvement suggestion",
      "priority": "high|medium|low",
      "elementId": "id of element to modify (if applicable)"
    }
  ],
  "colorSuggestions": ["#color1", "#color2", "#color3"],
  "layoutSuggestions": ["suggestion1", "suggestion2"],
  "strengths": ["what's working well"]
}

Focus on:
- Visual hierarchy and readability
- Color harmony and contrast
- Spacing and alignment
- Typography choices
- Overall composition balance`

    const { text } = await generateText({
      model: xai("grok-3"),
      system: systemPrompt,
      prompt: `Analyze this design and provide improvement suggestions for: ${designGoal || "better visual impact"}`,
      temperature: 0.6,
    })

    let analysisData
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        analysisData = JSON.parse(jsonMatch[0])
      } else {
        analysisData = JSON.parse(text)
      }
    } catch (parseError) {
      // Fallback response
      analysisData = {
        overallScore: 7,
        improvements: [
          {
            category: "layout",
            suggestion: "Consider adjusting element spacing for better visual balance",
            priority: "medium",
            elementId: null,
          },
        ],
        colorSuggestions: ["#3B82F6", "#8B5CF6", "#10B981"],
        layoutSuggestions: ["Align elements to a grid", "Increase whitespace around key elements"],
        strengths: ["Good use of typography", "Clear visual hierarchy"],
      }
    }

    return NextResponse.json(analysisData)
  } catch (error) {
    console.error("Design analysis error:", error)
    return NextResponse.json({ error: "Failed to analyze design" }, { status: 500 })
  }
}
