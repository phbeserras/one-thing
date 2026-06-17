import { streamText } from "ai"

import { MAX_ENTRY_LENGTH } from "@/lib/constants"
import { createClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return new Response("Unauthorized", { status: 401 })
    }

    const { prompt } = await req.json()

    if (!prompt || typeof prompt !== "string") {
      return new Response("Prompt is required", { status: 400 })
    }

    const trimmed = prompt.trim()
    if (!trimmed || trimmed.length > MAX_ENTRY_LENGTH) {
      return new Response("Invalid prompt", { status: 400 })
    }

    const result = streamText({
      model: "openai/gpt-4o-mini",
      system:
        "Responda com uma única frase encorajadora ou reflexiva sobre o que a pessoa escreveu. Seja breve. Responda em português.",
      prompt: trimmed,
    })

    return result.toTextStreamResponse()
  } catch (err) {
    console.error("encourage route error:", err)
    return new Response("Internal server error", { status: 500 })
  }
}
