"use client"

import { useState } from "react"

import { GoalDisplay } from "@/components/one-thing/goal-display"
import { GoalForm } from "@/components/one-thing/goal-form"
import { OneThingLogo } from "@/components/one-thing/icons"
import type { Goal } from "@/lib/goals"

export function GoalExperience({ initialGoal }: { initialGoal: Goal | null }) {
  const [live, setLive] = useState<{ text: string; encouragement: string } | null>(null)

  const display = live ?? initialGoal

  return (
    <>
      {display ? (
        <GoalDisplay
          goal={{
            id: live ? "live" : initialGoal!.id,
            text: display.text,
            encouragement: display.encouragement || "Pensando...",
            date: live ? new Date().toISOString() : initialGoal!.date,
          }}
        />
      ) : (
        <section className="flex flex-col items-center text-center">
          <OneThingLogo className="size-16 sm:size-20" />
          <p className="mt-6 max-w-xl text-pretty text-lg font-semibold leading-relaxed text-muted-foreground">
            Defina sua one thing abaixo
          </p>
        </section>
      )}

      <GoalForm onStreaming={setLive} />
    </>
  )
}
