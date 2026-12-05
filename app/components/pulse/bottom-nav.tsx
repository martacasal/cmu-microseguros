"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { Icon } from "./icon"
import { HoldToStop } from "./hold-to-stop"
import { historyId, useHomeId, useStore } from "@/lib/session-store"

/**
 * v2/Nav · floating navy bar: Home · Turn on (shield ✓, or shield ✕ when covered) · History.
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
    cn(
      "flex size-11 items-center justify-center rounded-full transition-colors",
      "bg-white",
      active ? "text-indigo-950" : "text-indigo-500 hover:text-indigo-950"
    )
  return (
    <nav
      aria-label="Main"
      className={cn("relative flex items-center rounded-[36px] bg-surface-inverse px-2 py-[7px]", className)}
    >
      <Link href={homeLink} aria-label="Home" title="Home" aria-current={tab === "home" ? "page" : undefined} className={side(tab === "home")}>
        <Icon name="home" />
      </Link>
      <span aria-hidden className="w-[116px] shrink-0" />
      {covered ? (
        <HoldToStop href={actionHref} />
      ) : (
        <Link
          href={actionHref}
          aria-label="Turn on cover"
          title="Turn on cover"
          className="absolute top-1/2 left-1/2 flex size-[92px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface-accent text-text-on-accent ring-[6px] ring-surface-page transition-colors hover:bg-indigo-600"
        >
          <Icon name="shield" box={40} />
        </Link>
      )}
      <Link href={historyLink} aria-label="History" title="History" aria-current={tab === "history" ? "page" : undefined} className={side(tab === "history")}>
        <Icon name="history" />
      </Link>
    </nav>
  )
}

export { BottomNav }
