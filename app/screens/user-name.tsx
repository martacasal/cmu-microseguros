"use client"

import { firstName, useStore } from "@/lib/session-store"

/** The person's first name, from what they typed at sign-up (02.3). */
export function FirstName() {
  const { user } = useStore()
  return <>{firstName(user)}</>
}

/** Everything after the first name ("Costa"), or nothing. */
export function LastNames() {
  const { user } = useStore()
  return <>{user.name.trim().split(/\s+/).slice(1).join(" ")}</>
}

/** "Football · 1 h 30 · up to €6.40": the last plan, for the home suggestion card. */
export { PlanSummary } from "./plan-summary"
