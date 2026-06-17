import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

import { GoalExperience } from "@/components/one-thing/goal-experience"
import { GoalHistory } from "@/components/one-thing/goal-history"
import { getEntries } from "@/lib/entries"

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const entries = await getEntries()
  const currentGoal = entries[0] ?? null
  const goalHistory = entries.slice(1)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-16">
      <div className="flex w-full max-w-2xl flex-col items-center gap-12">
        <GoalExperience initialGoal={currentGoal} />

        <hr className="w-16 border-t border-foreground/40" />

        <GoalHistory goals={goalHistory} />
      </div>
    </main>
  )
}
