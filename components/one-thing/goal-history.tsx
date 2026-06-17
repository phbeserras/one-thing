import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import type { Goal } from "@/lib/goals"

/** Formats an ISO date string into a short, human-friendly label. */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
  })
}

/**
 * List of the latest goals. Each one is a shadcn Card wrapped in a Link, so
 * navigation works end to end with placeholder content.
 */
export function GoalHistory({ goals }: { goals: Goal[] }) {
  return (
    <section className="flex flex-col items-center text-center">
      <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
        History
      </h2>

      <ul className="mt-4 flex w-full flex-col gap-3">
        {goals.map((goal) => (
          <li key={goal.id}>
            <Link
              href={`/goals/${goal.id}`}
              className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Card className="bg-card/60 transition-colors hover:bg-card">
                <CardContent className="flex items-center justify-between gap-3 text-left">
                  <div>
                    <p className="font-bold text-foreground">{goal.text}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(goal.date)}
                    </p>
                  </div>
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
