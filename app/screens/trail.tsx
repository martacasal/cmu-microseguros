"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { RoundButton } from "@/components/pulse"

/**
 * Screen trail: the screens a person went through in this tab, kept in sessionStorage so it works
 * inside the viewport-shell iframe and survives reloads. The Back button uses it only to know whether
 * there is an earlier PULSE screen to go back to; the step back itself is the browser history (-1).
 */
const KEY = "pulse:trail"
const MAX = 40

function read(): string[] {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "[]")
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : []
  } catch {
    return []
  }
}

function write(trail: string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(trail.slice(-MAX)))
  } catch {
    // storage blocked (private mode): the back button falls back to its default screen
  }
}

const BACK_FLAG = "pulse:trail-back"

/**
 * Mounted by /s/[id]: keeps the trail as a back stack. Returning to a screen already in it drops
 * everything opened after it (Home → Profile → Gear → Profile = Home → Profile). A tap on any
 * "Back" button also counts as going back: the screen it leaves is dropped, so a screen opened
 * directly (10.5 from the screen list) never becomes the "back" of its own parent.
 */
export function TrailRecorder({ id }: { id: string }) {
  React.useEffect(() => {
    let wentBack = false
    try {
      wentBack = sessionStorage.getItem(BACK_FLAG) === "1"
      sessionStorage.removeItem(BACK_FLAG)
    } catch {}
    const stack = backStack(read())
    if (stack[stack.length - 1] === id) return
    if (wentBack && !stack.includes(id)) stack.pop()
    write(backStack([...stack, id]))
  }, [id])

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('[aria-label="Back"]')) {
        try {
          sessionStorage.setItem(BACK_FLAG, "1")
        } catch {}
      }
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])
  return null
}

/**
 * The trail read as a back stack: returning to a screen drops everything opened after it.
 * Kept so the trail stays short; the Back button itself follows the browser history.
 */
function backStack(trail: string[]): string[] {
  const stack: string[] = []
  for (const id of trail) {
    const at = stack.lastIndexOf(id)
    if (at >= 0) stack.length = at + 1
    else stack.push(id)
  }
  return stack
}

/**
 * True when this tab already showed another PULSE screen before the current one, so
 * history.back() stays inside the prototype instead of leaving it (link opened directly,
 * new tab, or the facilitator's Reset).
 */
function hasPreviousScreen(): boolean {
  if (typeof window === "undefined" || window.history.length <= 1) return false
  return read().length >= 2
}

/**
 * The one Back button for every screen: always one step back in the browser history (history -1),
 * exactly like the browser's own Back. When there is no earlier PULSE screen in this tab, it opens
 * `fallback` instead, so Back never leaves the prototype or does nothing.
 */
export function BackButton({ fallback, variant }: { fallback: string; variant?: "default" | "muted" | "inverse" }) {
  const router = useRouter()
  return (
    <RoundButton
      icon="back"
      aria-label="Back"
      variant={variant}
      onClick={() => {
        if (hasPreviousScreen()) router.back()
        else router.push(fallback)
      }}
    />
  )
}
