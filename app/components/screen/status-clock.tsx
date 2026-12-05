"use client"

import { hhmm, useClock } from "@/lib/session-store"

/** Status-bar time on the prototype's fictional clock (same clock as session start/end). */
export function StatusClock() {
  return <span suppressHydrationWarning>{hhmm(useClock())}</span>
}
