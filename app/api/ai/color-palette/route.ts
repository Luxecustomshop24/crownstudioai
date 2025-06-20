import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    if (!process.env.XAI_API_KEY) {
      return NextResponse.json({ error: "AI service not configured" }, { status: 503 })
    }

    const { prompt, mood = "professional", colorCount = 5 } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const systemPrompt = `You are a color theory expert and brand designer. Generate harmonious color palettes based on the given prompt and mood. 

Return your response as a JSON array with the following structure:
[
  {
    "hex": "#hexcode",
    "name": "Color Name",
    "usage": "Description of how this color should be used",
    "role": "primary|secondary|accent|neutral|background"
  }
]

Ensure colors are:
- Harmonious and work well together
- Appropriate for the specified mood and use case
- Include proper contrast ratios
- Follow color theory principles`

    const { text } = await generateText({
      model: xai("grok-3"),
      system: systemPrompt,
      prompt: `Generate a ${colorCount}-color palette for: ${prompt}\nMood: ${mood}\n\nProvide colors that work well together for this design context.`,
      maxTokens: 800,
    })

    // Try to parse the JSON response
    let colorPalette
    try {
      colorPalette = JSON.parse(text)
    } catch (parseError) {
      // Fallback palette if JSON parsing fails
      colorPalette = [
        { hex: "#2563EB", name: "Primary Blue", usage: "Main brand color", role: "primary" },
        { hex: "#1E40AF", name: "Dark Blue", usage: "Text and accents", role: "secondary" },
        { hex: "#EFF6FF", name: "Light Blue", usage: "Backgrounds", role: "background" },
        { hex: "#6B7280", name: "Gray", usage: "Secondary text", role: "neutral" },
        { hex: "#F59E0B", name: "Amber", usage: "Call-to-action", role: "accent" },
      ]
    }

    return NextResponse.json({
      success: true,
      palette: colorPalette,
      prompt,
      mood,
    })
  } catch (error) {
    console.error("AI Color Palette Error:", error)
    return NextResponse.json({ error: "Failed to generate color palette" }, { status: 500 })
  }
}
