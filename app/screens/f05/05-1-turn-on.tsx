"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { SportIcon, type SportName, ActivityTile, CtaButton, DurationBars, RiskBanner, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  GEAR,
  MAX_MINUTES,
  MIN_MINUTES,
  MIN_SESSION_PRICE,
  RISK_LEVEL_FACTOR,
  SLOT_MINUTES,
  SPORT,
  ZONE,
  eur,
  gearFee,
  hourFactor,
  quote,
  type GearId,
  type RiskLevel,
  type SportId,
} from "@/lib/pricing"
import { href } from "../types"

const ACTIVITIES = ["Running", "Football", "Cycling", "Surfing", "Hiking"] as const
type Activity = (typeof ACTIVITIES)[number]

const START_HOUR = 18 // 18:00, as in the Figma frame
const ZONE_ID = "park" // "at Parque da Cidade"

/** What each activity risks, shown in the risk card. The level comes from lib/pricing. */
const RISK_NOTE: Record<Activity, string> = {
  Running: "falls, ankle and knee",
  Football: "contact, knee and ankle",
  Cycling: "falls and collisions",
  Surfing: "water, board and reef",
  Hiking: "terrain, ankle and falls",
}
const GEAR_NOTE: Partial<Record<Activity, string>> = { Football: "ball" }

const RISK_LABEL: Record<RiskLevel, string> = { low: "Low risk", medium: "Medium risk", high: "High risk" }
const RISK_TONE: Record<RiskLevel, string> = {
  low: "bg-surface-info",
  medium: "bg-surface-warning",
  high: "bg-surface-danger-subtle",
}

const dur = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`
const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`

/** 05.1 Turn on · Figma 254:2583 — the estimate follows every change, from lib/pricing. */
export default function TurnOn() {
  const [activity, setActivity] = React.useState<Activity>("Football")
  const [minutes, setMinutes] = React.useState(90)
  const [gearOn, setGearOn] = React.useState(true)

  const sport = activity.toLowerCase() as SportId
  const risk = SPORT[sport].risk
  const gearId = (sport in GEAR ? sport : null) as GearId | null
  const q = quote({
    minutes,
    sport,
    gear: gearId && gearOn ? [gearId] : [],
    startHour: START_HOUR,
    zone: ZONE_ID,
  })

  const why = [
    `${RISK_LABEL[risk].toLowerCase()} ×${RISK_LEVEL_FACTOR[risk]}`,
    hourFactor(START_HOUR) > 1 && "evening",
    ZONE[ZONE_ID].label.toLowerCase(),
    gearId && gearOn && `${GEAR_NOTE[activity] ?? "gear"} covered`,
  ].filter(Boolean)
  const floor =
    q.minTopUp > 0
      ? `Includes the ${eur(MIN_SESSION_PRICE)} minimum.`
      : q.billedMinutes > minutes
        ? `Billed for at least ${MIN_MINUTES / 60} h.`
        : "Billed by the minute; unused minutes stay as credit."

  return (
    <PhoneScreen
      left={<RoundButton icon="back" href={href("04-2")} aria-label="Back" />}
      title="Turn on"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
      footer={
        <CtaButton href={href("05-4")} price={eur(q.total)}>
          See quote
        </CtaButton>
      }
    >
      <ScreenTitle size={32} muted="at Parque da Cidade">
        {activity}
      </ScreenTitle>
      <div className="grid grid-cols-3 gap-1.5">
        {ACTIVITIES.map((a) => (
          <ActivityTile
            key={a}
            sport={a.toLowerCase() as SportName}
            selected={activity === a}
            onClick={() => setActivity(a)}
            className="h-[84px] rounded-[24px] px-3.5 py-3 [&>span:first-child]:size-[22px]"
          >
            {a}
          </ActivityTile>
        ))}
        <Link
          href={href("05-2")}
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
            <p className="text-[44px] leading-[1.04] font-bold tracking-[-0.03em] tabular-nums">{dur(minutes)}</p>
            <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
              until {clock(START_HOUR * 60 + minutes)} · {SLOT_MINUTES}-min slots · max. {MAX_MINUTES / 60} h
            </p>
          </div>
          <RoundButton
            variant="minus"
            className="size-11 text-[20px] font-semibold"
            aria-label={`${SLOT_MINUTES} minutes less`}
            disabled={minutes <= SLOT_MINUTES}
            onClick={() => setMinutes((m) => Math.max(SLOT_MINUTES, m - SLOT_MINUTES))}
          >
            −
          </RoundButton>
          <RoundButton
            variant="plus"
            className="size-11 text-[20px] font-semibold"
            aria-label={`${SLOT_MINUTES} minutes more`}
            disabled={minutes >= MAX_MINUTES}
            onClick={() => setMinutes((m) => Math.min(MAX_MINUTES, m + SLOT_MINUTES))}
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
              + {eur(gearFee(gearId))} · {GEAR_NOTE[activity] ?? GEAR[gearId].label.toLowerCase()}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={gearOn}
            aria-label="Cover my gear"
            onClick={() => setGearOn((g) => !g)}
            className={cn(
              "relative h-8 w-[52px] shrink-0 rounded-full p-1 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/40",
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
        <p className="text-[13px] font-medium text-text-secondary-on-info">
          {dur(minutes)} · {why.join(" · ")}. {floor}
        </p>
      </div>
    </PhoneScreen>
  )
}
