"use client"

import { firstName, useStore } from "@/lib/session-store"

/** The person's first name, from what they typed at sign-up (02.3); `fallback` before that. */
export function FirstName({ fallback = "there" }: { fallback?: string }) {
  const { user } = useStore()
  return <>{user.name.trim() ? firstName(user) : fallback}</>
}

/** Everything after the first name ("Costa"); `fallback` when no name was typed yet. */
export function LastNames({ fallback = "" }: { fallback?: string }) {
  const { user } = useStore()
  return <>{user.name.trim() ? user.name.trim().split(/\s+/).slice(1).join(" ") : fallback}</>
}

/** "Football · 1 h 30 · up to €6.40": the last plan, for the home suggestion card. */
export { PlanSummary } from "./plan-summary"
