import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { contentType, topic, tone = "professional", length = "medium" } = await request.json()

    if (!contentType || !topic) {
      return NextResponse.json({ error: "Content type and topic are required" }, { status: 400 })
    }

    const systemPrompt = `You are a professional copywriter and content creator. Generate engaging, high-quality content for design projects.

Content specifications:
- Type: ${contentType}
- Topic: ${topic}
- Tone: ${tone}
- Length: ${length}

Provide your response as a JSON object:
{
  "content": "the generated content",
  "alternatives": ["alternative version 1", "alternative version 2"],
  "suggestions": ["tip1", "tip2", "tip3"]
}

Guidelines:
- Make content engaging and appropriate for the specified tone
- Ensure content is suitable for visual design contexts
- Keep headlines punchy and memorable
- Make body text scannable and clear
- Consider the target audience`

    const contentPrompts = {
      headline: `Create a compelling headline about: ${topic}`,
      subheading: `Write a supporting subheading for: ${topic}`,
      body: `Write engaging body text about: ${topic}`,
      cta: `Create a call-to-action button text for: ${topic}`,
      tagline: `Generate a memorable tagline for: ${topic}`,
      description: `Write a clear description for: ${topic}`,
    }

    const { text } = await generateText({
      model: xai("grok-3"),
      system: systemPrompt,
      prompt:
        contentPrompts[contentType as keyof typeof contentPrompts] || `Create ${contentType} content about: ${topic}`,
      temperature: 0.8,
    })

    let contentData
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        contentData = JSON.parse(jsonMatch[0])
      } else {
        contentData = JSON.parse(text)
      }
    } catch (parseError) {
      // Fallback response
      contentData = {
        content: text.trim(),
        alternatives: [],
        suggestions: ["Consider your target audience", "Keep it concise and impactful", "Test different variations"],
      }
    }

    return NextResponse.json(contentData)
  } catch (error) {
    console.error("Content generation error:", error)
    return NextResponse.json({ error: "Failed to generate content" }, { status: 500 })
  }
}
