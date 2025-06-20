import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    if (!process.env.XAI_API_KEY) {
      return NextResponse.json({ error: "AI service not configured" }, { status: 503 })
    }

    const { type, context, style = "professional" } = await request.json()

    if (!type || !context) {
      return NextResponse.json({ error: "Type and context are required" }, { status: 400 })
    }

    let systemPrompt = ""
    let userPrompt = ""

    switch (type) {
      case "headline":
        systemPrompt = `You are a copywriting expert. Generate compelling headlines that are attention-grabbing, clear, and action-oriented. Return only the headline text, no quotes or extra formatting.`
        userPrompt = `Create a ${style} headline for: ${context}`
        break

      case "description":
        systemPrompt = `You are a content writer specializing in clear, engaging descriptions. Write concise, benefit-focused copy that connects with the target audience. Return only the description text.`
        userPrompt = `Write a ${style} description for: ${context}`
        break

      case "cta":
        systemPrompt = `You are a conversion optimization expert. Create compelling call-to-action text that motivates users to take action. Keep it short (2-4 words). Return only the CTA text.`
        userPrompt = `Generate a ${style} call-to-action for: ${context}`
        break

      case "social-caption":
        systemPrompt = `You are a social media expert. Create engaging captions that encourage interaction, include relevant hashtags, and match the platform's tone. Keep it concise and engaging.`
        userPrompt = `Create a ${style} social media caption for: ${context}`
        break

      default:
        return NextResponse.json({ error: "Invalid content type" }, { status: 400 })
    }

    const { text } = await generateText({
      model: xai("grok-3"),
      system: systemPrompt,
      prompt: userPrompt,
      maxTokens: 200,
    })

    return NextResponse.json({
      success: true,
      content: text.trim(),
      type,
      context,
    })
  } catch (error) {
    console.error("AI Content Generation Error:", error)
    return NextResponse.json({ error: "Failed to generate content" }, { status: 500 })
  }
}
