"use client"

import { TextButton } from "@/components/pulse"
import { useHomeId } from "@/lib/session-store"
import { href } from "../types"

/** "Skip" for an onboarding step: on to `next`, or home when this is the last step. */
export function OnboardingSkip({ next, label = "Skip" }: { next?: string; label?: string }) {
  const home = useHomeId()
  return <TextButton href={href(next ?? home)}>{label}</TextButton>
}
