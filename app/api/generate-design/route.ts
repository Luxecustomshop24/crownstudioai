import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { prompt, designType = "general" } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const systemPrompt = `You are an expert UI/UX designer and creative director. Based on the user's request, generate detailed design specifications that can be used to create visual elements.

Your response should be a JSON object with the following structure:
{
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"],
  "elements": [
    {
      "type": "text|image|shape",
      "content": "text content if type is text",
      "x": number,
      "y": number,
      "width": number,
      "height": number,
      "color": "#hexcolor",
      "backgroundColor": "#hexcolor",
      "fontSize": number,
      "fontFamily": "font name",
      "rotation": number,
      "opacity": number
    }
  ],
  "colorPalette": ["#color1", "#color2", "#color3", "#color4", "#color5"],
  "typography": {
    "primary": "font name",
    "secondary": "font name"
  },
  "layout": {
    "style": "modern|minimal|bold|elegant|playful",
    "composition": "centered|asymmetric|grid|flowing"
  }
}

Design principles to follow:
- Use modern, accessible color combinations
- Ensure proper contrast ratios
- Create visual hierarchy with typography
- Balance elements for pleasing composition
- Consider the design type: ${designType}

Canvas dimensions: 800x600px. Position elements within these bounds.`

    const { text } = await generateText({
      model: xai("grok-3"),
      system: systemPrompt,
      prompt: `Create a ${designType} design based on this request: ${prompt}`,
      temperature: 0.7,
    })

    // Parse the AI response
    let designData
    try {
      // Extract JSON from the response if it's wrapped in markdown or other text
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        designData = JSON.parse(jsonMatch[0])
      } else {
        designData = JSON.parse(text)
      }
    } catch (parseError) {
      // Fallback if JSON parsing fails
      designData = {
        suggestions: [
          "Consider using a bold headline to grab attention",
          "Add complementary colors for visual interest",
          "Use whitespace effectively for better readability",
          "Include visual elements to support your message",
          "Maintain consistent typography throughout",
        ],
        elements: [],
        colorPalette: ["#3B82F6", "#8B5CF6", "#EF4444", "#10B981", "#F59E0B"],
        typography: {
          primary: "Inter",
          secondary: "Arial",
        },
        layout: {
          style: "modern",
          composition: "centered",
        },
      }
    }

    return NextResponse.json(designData)
  } catch (error) {
    console.error("Design generation error:", error)
    return NextResponse.json({ error: "Failed to generate design" }, { status: 500 })
  }
}
