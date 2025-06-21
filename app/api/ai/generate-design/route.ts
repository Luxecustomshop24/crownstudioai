import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"
import { createClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    return null
  }

  return createClient(supabaseUrl, supabaseKey)
}

async function getUserFromToken(request: NextRequest) {
  const supabase = getSupabaseClient()
  if (!supabase) return null

  const token = request.cookies.get("auth-token")?.value
  if (!token) return null

  try {
    if (!process.env.JWT_SECRET) return null
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as { userId: string }
    const { data: user } = await supabase.from("users").select("*").eq("id", decoded.userId).single()
    return user
  } catch {
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check if required environment variables are available
    if (!process.env.XAI_API_KEY) {
      return NextResponse.json({ error: "AI service not configured" }, { status: 503 })
    }

    const supabase = getSupabaseClient()
    if (!supabase) {
      return NextResponse.json({ error: "Database not configured" }, { status: 503 })
    }

    const user = await getUserFromToken(request)
    if (!user) {
      return NextResponse.json({ error: "Please sign in to use AI features" }, { status: 401 })
    }

    // Check if user has tokens (for trial users) or valid subscription
    if (user.plan === "trial" && user.tokens <= 0) {
      return NextResponse.json(
        {
          error: "No tokens remaining. Upgrade to Pro ($9.99/month) or Platinum ($100/year) for unlimited access.",
          needsUpgrade: true,
        },
        { status: 403 },
      )
    }

    const { prompt, designType = "general" } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const systemPrompt = `You are an elite graphic designer and AI assistant with expertise in modern design trends, color theory, and brand strategy. Based on the user's prompt, generate detailed, professional design suggestions including:

1. Layout recommendations (positioning, hierarchy, spacing, grid systems)
2. Color palette (5-7 colors with hex codes, psychological impact, and specific usage)
3. Typography suggestions (font pairings, sizes, weights, hierarchy)
4. Content suggestions (compelling headlines, body text, call-to-actions)
5. Visual elements (shapes, icons, images, textures to include)
6. Style direction (modern, minimalist, bold, luxury, etc.)
7. Brand positioning and emotional impact

Return your response as a JSON object with the following structure:
{
  "layout": {
    "style": "string",
    "arrangement": "string",
    "hierarchy": ["element1", "element2", "element3"],
    "gridSystem": "string",
    "spacing": "string"
  },
  "colorPalette": [
    {"color": "#hexcode", "name": "colorname", "usage": "description", "psychology": "emotional impact"},
    ...
  ],
  "typography": {
    "primaryFont": "fontname",
    "secondaryFont": "fontname",
    "headlineSize": number,
    "bodySize": number,
    "fontWeight": "string",
    "lineHeight": "string"
  },
  "content": {
    "headline": "compelling headline",
    "subheadline": "supporting subheadline",
    "bodyText": "engaging body content",
    "cta": "action-oriented CTA",
    "tagline": "memorable tagline"
  },
  "visualElements": [
    {"type": "shape|image|icon|texture", "description": "what to add", "position": "where to place", "purpose": "why include"}
  ],
  "styleDirection": "comprehensive style description",
  "brandStrategy": "brand positioning and target audience insights"
}`

    const { text } = await generateText({
      model: xai("grok-3"),
      system: systemPrompt,
      prompt: `Design brief: ${prompt}\nDesign type: ${designType}\n\nGenerate comprehensive, elite-level design recommendations that would impress professional designers and brand strategists.`,
      maxTokens: 3000,
    })

    // Consume token for trial users
    if (user.plan === "trial") {
      await supabase
        .from("users")
        .update({ tokens: user.tokens - 1 })
        .eq("id", user.id)
    }

    // Try to parse the JSON response
    let designSuggestions
    try {
      designSuggestions = JSON.parse(text)
    } catch (parseError) {
      // Enhanced fallback response
      designSuggestions = {
        layout: {
          style: "modern minimalist",
          arrangement: "asymmetrical balance",
          hierarchy: ["hero headline", "supporting visual", "body content", "call-to-action"],
          gridSystem: "12-column responsive grid",
          spacing: "generous whitespace with 24px base unit",
        },
        colorPalette: [
          {
            color: "#0F172A",
            name: "Midnight Black",
            usage: "Primary text and headers",
            psychology: "Authority and sophistication",
          },
          {
            color: "#3B82F6",
            name: "Electric Blue",
            usage: "Primary brand color and CTAs",
            psychology: "Trust and innovation",
          },
          { color: "#06B6D4", name: "Cyan Accent", usage: "Interactive elements", psychology: "Energy and clarity" },
          {
            color: "#F8FAFC",
            name: "Pure White",
            usage: "Background and negative space",
            psychology: "Cleanliness and simplicity",
          },
          { color: "#64748B", name: "Slate Gray", usage: "Secondary text", psychology: "Balance and neutrality" },
          { color: "#F59E0B", name: "Amber Gold", usage: "Highlights and accents", psychology: "Premium and warmth" },
        ],
        typography: {
          primaryFont: "Inter",
          secondaryFont: "JetBrains Mono",
          headlineSize: 48,
          bodySize: 16,
          fontWeight: "600 for headlines, 400 for body",
          lineHeight: "1.2 for headlines, 1.6 for body",
        },
        content: {
          headline: "Transform Your Vision Into Reality",
          subheadline: "Professional design solutions that captivate and convert",
          bodyText: "Elevate your brand with cutting-edge design that speaks to your audience and drives results.",
          cta: "Start Creating",
          tagline: "Where creativity meets strategy",
        },
        visualElements: [
          {
            type: "gradient",
            description: "Subtle gradient overlay",
            position: "background",
            purpose: "Add depth and visual interest",
          },
          {
            type: "geometric",
            description: "Abstract geometric shapes",
            position: "decorative elements",
            purpose: "Modern aesthetic appeal",
          },
          {
            type: "image",
            description: "High-quality hero image",
            position: "focal point",
            purpose: "Emotional connection",
          },
        ],
        styleDirection:
          "Contemporary minimalist design with bold typography, strategic use of whitespace, and premium color palette",
        brandStrategy: "Positioning as innovative, trustworthy, and premium solution for discerning professionals",
        rawResponse: text,
      }
    }

    return NextResponse.json({
      success: true,
      suggestions: designSuggestions,
      prompt: prompt,
      tokensRemaining: user.plan === "trial" ? user.tokens - 1 : "unlimited",
    })
  } catch (error) {
    console.error("AI Design Generation Error:", error)
    return NextResponse.json({ error: "Failed to generate design suggestions" }, { status: 500 })
  }
}
