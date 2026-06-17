"use client"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

import { WandSparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OneThingLogo } from "@/components/one-thing/icons";

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const supabase = createClient()
    async function handleMagicLink() {
        const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
        })
        setMessage(error ? error.message : "Verifique seu email!")
    }
  return (
    // 1. Page shell — full screen, beige background
    <div className="flex min-h-full w-full max-w-2xl mx-auto flex-col bg-background">

      {/* 2. Branding block — grows to fill space above the form */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">

        {/* 3. Logo  */}
        <OneThingLogo className="size-20 mt-10" />

        {/* 4. Title + tagline */}
        <h1 className="mt-6 text-6xl font-bold text-foreground">
          One Thing
        </h1>
        <p className="mt-6 mb-6 text-base text-foreground">
          Focus on what matters.
          <br />
          One day at a time.
        </p>
      </div>

      {/* 5. Form area — sits at the bottom */}
      <div className="flex flex-col gap-3 px-6 pb-10 w-full max-w-sm mx-auto">
        <Input onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Your email"
          className="h-12 border-0 bg-white text-base shadow-none"
        />

        <Button onClick={handleMagicLink}
          type="button"
          className="h-12 w-full gap-2 bg-primary/50 text-base text-white hover:bg-primary/90"
        >
          <WandSparkles className="size-4" />
          Sign in with Magic Link
        </Button>
      </div>

    </div>
  );
}