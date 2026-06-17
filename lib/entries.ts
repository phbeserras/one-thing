import { createClient } from "@/lib/supabase/server"
import { toGoal, type Goal } from "@/lib/goals"

export async function getEntries(): Promise<Goal[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("entries")
    .select("id, content, ai_response, created_at")
    .order("created_at", { ascending: false })

  if (error) throw error
  return (data ?? []).map(toGoal)
}
