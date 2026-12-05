"use client"

import { duration, eur } from "@/lib/price"
import { activityLabel, sessionPrice, useClock, useStore } from "@/lib/session-store"

export function PlanSummary({ part }: { part: "activity" | "footer" }) {
  const { session } = useStore()
  const now = useClock()
  if (part === "activity") return <>{activityLabel(session)}</>
  return (
    <span suppressHydrationWarning>
      {duration(session.durationMin)} · up to {eur(sessionPrice(session, now).total)}
    </span>
  )
}
