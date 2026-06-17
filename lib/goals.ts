export type Goal = {
  id: string
  text: string
  encouragement: string
  date: string
}

export type EntryRow = {
  id: number
  content: string
  ai_response: string | null
  created_at: string
}

export function toGoal(entry: EntryRow): Goal {
  return {
    id: String(entry.id),
    text: entry.content,
    encouragement: entry.ai_response ?? "Seu incentivo está a caminho...",
    date: entry.created_at,
  }
}
