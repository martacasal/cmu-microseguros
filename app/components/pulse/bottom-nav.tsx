"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { Icon } from "./icon"
import { HoldToStop } from "./hold-to-stop"
import { historyId, useHomeId, useStore } from "@/lib/session-store"

/**
 * v2/Nav · floating navy bar: Home · Turn on (shield ✓, blue) or Covered (shield ✓, light blue, hold to stop) · History.
 * Every item has a visible label, not only an icon.
 * The main action is a 92px button raised above the bar; an empty slot keeps it clear of the side buttons.
 * Home goes to the covered home (04.3) during a session and to 04.1 otherwise, unless homeHref is given.
 */
function BottomNav({
  tab = "home",
  covered: coveredProp,
  homeHref,
  actionHref: actionProp,
  historyHref,
  className,
}: {
  tab?: "home" | "history" | "none"
  covered?: boolean
  homeHref?: string
  actionHref?: string
  historyHref?: string
  className?: string
}) {
  const home = useHomeId()
  const store = useStore()
  const historyLink = historyHref ?? `/s/${historyId(store)}`
  // Without an explicit state, follow the session: covered during an active session.
  const covered = coveredProp ?? home === "04-3"
  const actionHref = actionProp ?? (covered ? "/s/08-1" : "/s/05-1")
  const homeLink = homeHref ?? `/s/${home}`
  const side = (active: boolean) =>
    cn("group/nav flex w-16 flex-col items-center gap-1 text-[13px] leading-none font-semibold transition-colors", active ? "text-text-inverse" : "text-text-inverse-muted hover:text-text-inverse")
  const dot = (active: boolean) =>
    cn("flex size-10 items-center justify-center rounded-full bg-white transition-colors", active ? "text-indigo-950" : "text-indigo-500 group-hover/nav:text-indigo-950")
  return (
    <nav
      aria-label="Main"
      className={cn("relative flex items-center rounded-full bg-surface-inverse px-3 py-2", className)}
    >
      <Link href={homeLink} aria-current={tab === "home" ? "page" : undefined} className={side(tab === "home")}>
        <span className={dot(tab === "home")}>
          <Icon name="home" />
        </span>
        Home
      </Link>
      <span aria-hidden className="w-[108px] shrink-0" />
      {covered ? (
        <HoldToStop href={actionHref} />
      ) : (
        <Link
          href={actionHref}
          aria-label="Turn on cover"
          className="absolute top-1/2 left-1/2 flex size-[92px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-surface-accent text-text-on-accent ring-[6px] ring-surface-page transition-colors hover:bg-indigo-600"
        >
          <Icon name="shield" box={34} />
          <span className="text-[13px] leading-none font-semibold">Turn on</span>
        </Link>
      )}
      <Link href={historyLink} aria-current={tab === "history" ? "page" : undefined} className={side(tab === "history")}>
        <span className={dot(tab === "history")}>
          <Icon name="history" />
        </span>
        History
      </Link>
    </nav>
  )
}

export { BottomNav }
