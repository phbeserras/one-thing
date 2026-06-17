"use server"

import { MAX_ENTRY_LENGTH } from "@/lib/constants"
import { createClient } from "@/lib/supabase/server"

export async function createEntry(content: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: "Não autenticado" }

  const trimmed = content.trim()
  if (!trimmed || trimmed.length > MAX_ENTRY_LENGTH) {
    return { error: "Texto inválido" }
  }

  const { data, error } = await supabase
    .from("entries")
    .insert({
      user_id: user.id,
      content: trimmed,
    })
    .select("id")
    .single()

  return error ? { error: error.message } : { success: true, id: data.id }
}

export async function updateEntryAiResponse(entryId: number, aiResponse: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: "Não autenticado" }

  const trimmed = aiResponse.trim()
  if (!trimmed || trimmed.length > MAX_ENTRY_LENGTH) {
    return { error: "Resposta inválida" }
  }

  const { error } = await supabase
    .from("entries")
    .update({ ai_response: trimmed })
    .eq("id", entryId)
    .eq("user_id", user.id)

  return error ? { error: error.message } : { success: true }
}
