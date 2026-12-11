"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { eur, priceRule } from "@/lib/price"
import { hhmm, mmss, sessionMinimum, usedPrice, useSessionView } from "@/lib/session-store"
import { cn } from "cn"
import { PulseLogo, RoundButton } from "@/components/pulse"
import { withNumberFont } from "@/components/pulse/title-numbers"
import { href } from "../types"

/** "estado · protegido" pill: periwinkle surface + covered dot. */
export function CoveredPill({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-[20px] bg-surface-info px-3.5 py-[9px] text-[14px] leading-[1.32] font-semibold text-text-primary", className)}>
      <span className="size-2.5 rounded-full bg-status-covered" />
      Covered
    </span>
  )
}

/** Top row of an active session: covered pill, PULSE wordmark and SOS, all centred on one line. */
export function SessionTopBar() {
  return (
    <div className="mt-[30px] grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 md:mt-8">
      <CoveredPill className="justify-self-start" />
      <PulseLogo className="h-3.5 text-indigo-500" />
      <RoundButton variant="sos" href={href("11-1")} aria-label="SOS" className="justify-self-end">
        SOS
      </RoundButton>
    </div>
  )
}

/** "anel de tempo": track ring + indigo progress arc from 12 o'clock clockwise, time centred. */
export function TimerRing({
  size,
  stroke,
  progress,
  time,
  caption,
  timeSize,
}: {
  size: number
  stroke: number
  progress: number
  time: string
  caption: string
  timeSize: number
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative mx-auto shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-progress-track" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={`${c * progress} ${c}`}
          className="stroke-progress-fill"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center">
        <p className="leading-[1.04] font-bold tracking-[-0.03em] tabular-nums" style={{ fontSize: timeSize }}>
          {time}
        </p>
        <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">{caption}</p>
      </div>
    </div>
  )
}

/** Dimmed background + bottom sheet (radius 32 top, handle, 24px gutter, 34px bottom). */
export function BottomSheet({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-indigo-950/50" />
      <div
        role="dialog"
        className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl"
      >
        <span aria-hidden className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
        {children}
      </div>
    </>
  )
}

/**
 * 28px title for the sheets and the "so far" block, same type as the screen titles. A sentence is one
 * colour ("Extend your session"); `muted` is only for context data ("€1.20 so far / at most €6.40").
 */
export function SmallTitle({ children, muted }: { children: React.ReactNode; muted?: React.ReactNode }) {
  return (
    <h2 className="w-full font-title text-[28px] leading-[1.04] font-bold tracking-[-0.005em] text-balance">
      <span className="text-text-primary">{withNumberFont(children)}</span>
      {muted && (
        <>
          <br />
          <span className="text-text-secondary">{withNumberFont(muted)}</span>
        </>
      )}
    </h2>
  )
}

export const EXTEND_OPTIONS = [
  { label: "+0h30", minutes: 30 },
  { label: "+1h00", minutes: 60 },
] as const

/**
 * Live numbers of the current session, shared by 04.3, 08.x, 11.1 and 12.9 so they always agree:
 * time left (counting down every second), ring progress, end time, and what ending now costs.
 */
export function useSessionNumbers() {
  const v = useSessionView()
  // "So far": the share of the session total for the time elapsed (counts up with the clock).
  const spent = v.session.durationMin ? Math.round(((v.session.price * v.usedMin) / v.session.durationMin) * 100) / 100 : 0
  // Ending now: billed for the minutes used, with the 1 h minimum (what the receipt charges).
  const endNow = usedPrice(v.session, v.usedMin).total
  const minimum = Math.min(sessionMinimum(v.session, v.session.startTime ?? v.now), v.session.price || Infinity)
  return {
    ...v,
    time: mmss(v.leftSec),
    end: v.session.endTime ? hhmm(v.session.endTime) : "—",
    spent,
    spentLabel: eur(spent),
    endNow,
    endNowLabel: eur(endNow),
    paidLabel: eur(v.session.price),
    /** the pricing rule for this session, same words as the quote */
    rule: priceRule(v.session.price, minimum),
    minimum,
  }
}

/** When the session reaches its end time while a session screen is open, show the receipt (09.2). */
export function useAutoEndRedirect() {
  const router = useRouter()
  const { autoEnded, status } = useSessionView()
  React.useEffect(() => {
    if (status === "ended" && autoEnded) router.replace("/s/09-2")
  }, [status, autoEnded, router])
}
