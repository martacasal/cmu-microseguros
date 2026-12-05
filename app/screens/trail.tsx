"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { RoundButton } from "@/components/pulse"
import { href } from "./types"

/**
 * Screen trail: the screens a person went through in this tab, kept in sessionStorage so it works
 * inside the viewport-shell iframe and survives reloads. Used by the chat's back button to return to
 * wherever the person entered the chat from (Home, Quote, Profile, Help centre, SOS sheet, ...).
 */
const KEY = "pulse:trail"
const MAX = 40

/** Screens that open the next one on their own; "back" never lands on them. */
const PASS_THROUGH = new Set(["05-4", "07-2"])

/** Every step of the help chats. Back from any of them leaves the chat for the screen before it. */
export const CHAT_SCREENS = new Set(["11-2", "11-3", "11-4", "11-5", "13-2", "13-3", "13-4", "13-5"])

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

/** The last screen visited before the current chat, or null when the chat was opened directly. */
function chatOrigin(): string | null {
  const trail = read()
  for (let i = trail.length - 1; i >= 0; i--) {
    if (!CHAT_SCREENS.has(trail[i])) return trail[i]
  }
  return null
}

/**
 * Back button for every chat step: returns to the screen the person was on before entering the chat,
 * whatever it was. With no earlier screen (link opened directly), goes to `fallback`.
 */
export function ChatBackButton({ fallback }: { fallback: string }) {
  const router = useRouter()
  return (
    <RoundButton
      icon="back"
      aria-label="Back"
      onClick={() => {
        const origin = chatOrigin()
        router.push(origin ? href(origin) : href(fallback))
      }}
    />
  )
}

/**
 * The trail read as a back stack: returning to a screen drops everything opened after it, like a
 * browser history. Home → Profile → Gear → Profile becomes Home → Profile, so "back" from Profile
 * goes Home instead of looping between Profile and Gear.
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

/** The screen before the current one in the back stack (skipping pass-through screens), or null. */
function previousScreen(current: string): string | null {
  const stack = backStack(read())
  const at = stack.lastIndexOf(current)
  for (let i = (at >= 0 ? at : stack.length) - 1; i >= 0; i--) {
    if (!PASS_THROUGH.has(stack[i])) return stack[i]
  }
  return null
}

/** Back to wherever the person came from (screens reachable from more than one flow, e.g. 06.1 Quote). */
export function TrailBackButton({ current, fallback }: { current: string; fallback: string }) {
  const router = useRouter()
  return (
    <RoundButton
      icon="back"
      aria-label="Back"
      onClick={() => router.push(href(previousScreen(current) ?? fallback))}
    />
  )
}
