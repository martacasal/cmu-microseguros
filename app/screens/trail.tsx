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

/** Mounted by /s/[id]: records each screen once per visit. */
export function TrailRecorder({ id }: { id: string }) {
  React.useEffect(() => {
    const trail = read()
    if (trail[trail.length - 1] !== id) write([...trail, id])
  }, [id])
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
