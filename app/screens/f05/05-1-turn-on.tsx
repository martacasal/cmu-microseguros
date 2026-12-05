"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { SportIcon, type SportName, ActivityTile, CtaButton, DurationBars, RiskBanner, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  ACTIVITIES,
  MAX_MINUTES,
  MIN_MINUTES,
  RISK_LABEL,
  RISK_LEVEL_FACTOR,
  SLOT_MINUTES,
  calculatePrice,
  duration,
  eur,
  gearFor,
  gearName,
  type ActivityId,
  type RiskLevel,
} from "@/lib/price"
import { activityLabel, hhmm, sessionPrice, setSession, startHourOf, useClock, useHomeId, useStore, payWithCredit } from "@/lib/session-store"
import { href } from "../types"

/** What each activity risks, shown in the risk card. The level comes from lib/price. */
const RISK_NOTE: Record<ActivityId, string> = {
  running: "falls, ankle and knee",
  football: "contact, knee and ankle",
  cycling: "falls and collisions",
  surfing: "water, board and reef",
  hiking: "terrain, ankle and falls",
  other: "as you described it",
}
const TILE_LABEL: Record<Exclude<ActivityId, "other">, string> = {
  running: "Running",
  football: "Football",
  cycling: "Cycling",
  surfing: "Surfing",
  hiking: "Hiking",
}

const RISK_TONE: Record<RiskLevel, string> = {
  low: "bg-surface-info",
  medium: "bg-surface-warning",
  high: "bg-surface-danger-subtle",
}


/** 05.1 Turn on · Figma 254:2583 — the estimate follows every change, from lib/pricing. */
export default function TurnOn() {
  const { session, credit } = useStore()
  const now = useClock()
  const home = useHomeId()
  const { activity, durationMin: minutes } = session
  const gearOn = session.gear
  const gearId = gearFor(activity)
  const q = sessionPrice(session, now)
  const risk = q.risk
  const hour = startHourOf(session, now)
  const dark = q.breakdown.find((r) => r.key === "dark")!.amount > 0
  const gearFee = calculatePrice({ activity, durationMin: minutes, gear: true, startHour: hour, otherRisk: session.otherRisk })
    .breakdown.find((r) => r.key === "gear")!.amount

  const why = [
    `${RISK_LABEL[risk].toLowerCase()} ×${RISK_LEVEL_FACTOR[risk]}`,
    dark && "evening",
    gearId && gearOn && `${gearName(activity)} covered`,
  ].filter(Boolean)
  const floor = q.breakdown.some((r) => r.key === "minimum")
    ? `Includes the ${eur(calculatePrice({ activity, durationMin: 0, gear: false, startHour: hour, otherRisk: session.otherRisk }).total)} minimum.`
    : q.billedMinutes > minutes
      ? `Billed for at least ${duration(MIN_MINUTES)}.`
      : "Billed by the minute; unused minutes stay as credit."

  return (
    <PhoneScreen
      left={<RoundButton icon="back" href={href(home)} aria-label="Back" />}
      title="Turn on"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
      footer={
        <CtaButton href={href("05-4")} price={eur(payWithCredit(q.total, credit).toPay)}>
          See quote
        </CtaButton>
      }
    >
      <ScreenTitle size={32} muted={`at ${session.place}`}>
        {activityLabel(session)}
      </ScreenTitle>
      <div className="grid grid-cols-3 gap-1.5">
        {ACTIVITIES.map((a) => (
          <ActivityTile
            key={a}
            sport={a as SportName}
            selected={activity === a}
            onClick={() => setSession({ activity: a, gear: gearFor(a) != null })}
            className="h-[84px] rounded-[24px] px-3.5 py-3 [&>span:first-child]:size-[22px]"
          >
            {TILE_LABEL[a]}
          </ActivityTile>
        ))}
        <Link
          href={href("05-2")}
          aria-current={activity === "other" ? "true" : undefined}
          className="flex h-[84px] flex-col justify-between rounded-[24px] bg-surface-card px-3.5 py-3 text-[14px] font-semibold text-text-primary transition-colors hover:bg-surface-subtle"
        >
          <SportIcon name="other" className="size-[22px]" />+ Other
        </Link>
      </div>
      <RiskBanner
        aria-live="polite"
        className={cn(
          "flex w-full rounded-[20px] py-2.5 pr-4 pl-2.5 text-[13px] font-semibold [&>span:first-child]:size-[22px]",
          RISK_TONE[risk]
        )}
      >
        {RISK_LABEL[risk]} · {RISK_NOTE[activity]}
      </RiskBanner>
      <div className="flex flex-col gap-3.5 rounded-[28px] bg-surface-card px-5 py-[18px]">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-[44px] leading-[1.04] font-bold tracking-[-0.03em] tabular-nums">{duration(minutes)}</p>
            <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
              until {hhmm(now + minutes * 60000)} · {SLOT_MINUTES}-min slots · max. {duration(MAX_MINUTES)}
            </p>
          </div>
          <RoundButton
            variant="minus"
            className="size-11 text-[20px] font-semibold"
            aria-label={`${SLOT_MINUTES} minutes less`}
            disabled={minutes <= SLOT_MINUTES}
            onClick={() => setSession({ durationMin: minutes - SLOT_MINUTES })}
          >
            −
          </RoundButton>
          <RoundButton
            variant="plus"
            className="size-11 text-[20px] font-semibold"
            aria-label={`${SLOT_MINUTES} minutes more`}
            disabled={minutes >= MAX_MINUTES}
            onClick={() => setSession({ durationMin: minutes + SLOT_MINUTES })}
          >
            +
          </RoundButton>
        </div>
        <DurationBars
          value={minutes / SLOT_MINUTES}
          max={MAX_MINUTES / SLOT_MINUTES}
          className="w-full gap-[7.3px] [&>span]:h-7 [&>span]:rounded-[6px]"
        />
      </div>
      {gearId && (
        <div className="flex items-center gap-3 rounded-[28px] bg-surface-card px-5 py-3.5">
          <div className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
            <p className="text-[15px] font-semibold">Cover my gear</p>
            <p className="text-[12px] font-medium text-text-secondary">
              + {eur(gearFee)} · {gearName(activity)}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={gearOn}
            aria-label="Cover my gear"
            onClick={() => setSession({ gear: !gearOn })}
            className={cn(
              "relative h-8 w-[52px] shrink-0 rounded-full p-1 outline-none after:absolute after:-inset-y-1.5 after:inset-x-0 after:content-[''] transition-colors focus-visible:ring-3 focus-visible:ring-ring/40",
              gearOn ? "bg-surface-brand" : "bg-control-off"
            )}
          >
            <span
              className={cn(
                "block size-6 rounded-full bg-surface-card shadow-sm transition-transform",
                gearOn ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>
      )}
      <div aria-live="polite" className="flex flex-col gap-1 rounded-[28px] bg-surface-info px-5 py-4 leading-[1.32]">
        <p className="text-[11px] font-semibold tracking-[0.06em] text-text-secondary-on-info uppercase">Estimate</p>
        <p className="text-[32px] leading-[1.04] font-bold tracking-[-0.03em] tabular-nums">{eur(q.total)}</p>
        {credit > 0 && (
          <p className="text-[13px] font-semibold text-text-secondary-on-info">
            − {eur(payWithCredit(q.total, credit).applied)} credit · you pay {eur(payWithCredit(q.total, credit).toPay)}
          </p>
        )}
        <p className="text-[13px] font-medium text-text-secondary-on-info">
          {duration(minutes)} · {why.join(" · ")}. {floor}
        </p>
      </div>
    </PhoneScreen>
  )
}
