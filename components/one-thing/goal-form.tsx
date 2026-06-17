"use client"

import { useState, useEffect } from "react"
import { useCompletion } from "@ai-sdk/react"
import { useRouter } from "next/navigation"

import { createEntry, updateEntryAiResponse } from "@/app/actions/entries"
import { MAX_ENTRY_LENGTH } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StarIcon } from "@/components/one-thing/icons"

export function GoalForm({
  onStreaming,
}: {
  onStreaming?: (data: { text: string; encouragement: string }) => void
}) {
  const router = useRouter()
  const [value, setValue] = useState("")
  const [submittedText, setSubmittedText] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { completion, complete, isLoading, error: completionError } = useCompletion({
    api: "/api/encourage",
    streamProtocol: "text",
  })

  useEffect(() => {
    if (submittedText && (completion || isLoading)) {
      onStreaming?.({ text: submittedText, encouragement: completion })
    }
  }, [completion, isLoading, submittedText, onStreaming])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || trimmed.length > MAX_ENTRY_LENGTH || isSubmitting) return

    setIsSubmitting(true)
    setError(null)
    setSubmittedText(trimmed)
    setValue("")

    const result = await createEntry(trimmed)

    if (result.error || !("id" in result)) {
      setError(result.error ?? "Erro ao salvar")
      setIsSubmitting(false)
      setSubmittedText(null)
      return
    }

    const finalText = await complete(trimmed)

    if (finalText) {
      const updateResult = await updateEntryAiResponse(result.id, finalText)
      if (updateResult.error) {
        setError(updateResult.error)
      } else {
        setSubmittedText(null)
        router.refresh()
      }
    } else if (completionError) {
      setError(completionError.message)
    }

    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-sm flex-col gap-3">
      <label htmlFor="goal" className="sr-only">
        What&apos;s your one thing?
      </label>
      <Input
        id="goal"
        name="goal"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="What's your one thing?"
        maxLength={MAX_ENTRY_LENGTH}
        disabled={isSubmitting}
        className="h-12 rounded-xl border-transparent bg-card px-4 text-center text-base shadow-sm placeholder:text-muted-foreground/70"
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 gap-2 rounded-xl bg-primary/50 text-primary-foreground [a]:hover:bg-primary/90 hover:bg-primary/90"
      >
        <StarIcon className="size-5" />
        {isSubmitting ? "Enviando..." : "Send to the universe"}
      </Button>

      {error ? (
        <p aria-live="polite" className="text-center text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </form>
  )
}
