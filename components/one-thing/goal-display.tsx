import { OneThingLogo } from "@/components/one-thing/icons"
import type { Goal } from "@/lib/goals" 

/**
 * Top hero block: logo, the fixed prompt copy, the current goal in large type,
 * and the AI-generated encouragement underneath.
 */
export function GoalDisplay({ goal }: { goal: Goal }) {
  return (
    <section className="flex flex-col items-center text-center">
      <OneThingLogo className="size-16 sm:size-20" />

      <p className="mt-6 text-base font-bold text-muted-foreground">
        My one thing for today is...
      </p>

      <h1 className="mt-3 text-pretty text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
        {goal.text}
      </h1>

      <p className="mt-8 max-w-xl text-pretty text-lg font-semibold leading-relaxed text-muted-foreground">
        {goal.encouragement}
      </p>
    </section>
  )
}
