"use client"

import * as React from "react"
import { cn } from "cn"
import { type SportName, ActivityTile, CtaButton, InfoCard, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  MAX_MINUTES,
  MIN_MINUTES,
  MIN_SESSION_PRICE,
  RISK_LEVEL_FACTOR,
  SLOT_MINUTES,
  SPORT,
  eur,
  quote,
  type SportId,
} from "@/lib/pricing"
import { href } from "../types"

const ACTIVITIES = ["Running", "Football", "Cycling", "Surfing", "Hiking", "+ Other"]
const START_HOUR = 18
const START = START_HOUR * 60
/** "+ Other" has no sport yet: show the range from the lowest- to the highest-risk sport. */
const RANGE_SPORTS: SportId[] = ["running", "skiing"]

const pad = (n: number) => String(n).padStart(2, "0")
const duration = (min: number) => {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h} h` : `${h} h ${pad(m)}`
}
const clock = (min: number) => `${pad(Math.floor(min / 60) % 24)}:${pad(min % 60)}`

/** 01.2 Price simulator · Figma 254:2175 */
export default function PriceSimulator() {
  const [activity, setActivity] = React.useState("Football")
  const [minutes, setMinutes] = React.useState(90)
  const filled = minutes / SLOT_MINUTES

  // Live estimate from lib/pricing (same rule as 05.1 and the quote), before any location is known.
  const sport = activity.startsWith("+") ? null : (activity.toLowerCase() as SportId)
  const q = sport ? quote({ minutes, sport, startHour: START_HOUR }) : null
  const [low, high] = RANGE_SPORTS.map((s) => quote({ minutes, sport: s, startHour: START_HOUR }).total)
  const risk = sport ? SPORT[sport].risk : null
  const riskText = risk ? `${risk[0].toUpperCase()}${risk.slice(1)} risk ×${RISK_LEVEL_FACTOR[risk]}` : ""
  const note = !q
    ? "Depends on the activity: pick one to see its price."
    : q.minTopUp > 0
      ? `${riskText} · includes the ${eur(MIN_SESSION_PRICE)} minimum.`
      : q.billedMinutes > minutes
        ? `${riskText} · billed for at least ${MIN_MINUTES / 60} h.`
        : `${riskText} · billed by the minute; unused minutes stay as credit.`

  return (
    <PhoneScreen
      left={<RoundButton icon="back" href={href("01-1")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
      footer={
        <CtaButton href={href("02-1")} className="text-center">
          Continue
        </CtaButton>
      }
    >
      <ScreenTitle muted="your workout cost?">How much does</ScreenTitle>

      <div className="grid grid-cols-3 gap-1.5">
        {ACTIVITIES.map((a) => (
          <ActivityTile
            key={a}
            sport={(a.startsWith("+") ? "other" : a.toLowerCase()) as SportName}
            selected={activity === a}
            onClick={() => setActivity(a)}
            className="h-[84px] rounded-[24px] px-3.5 py-3"
          >
            {a}
          </ActivityTile>
        ))}
      </div>

      <div className="flex flex-col gap-3.5 rounded-[28px] bg-surface-card px-5 py-[18px]">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-[44px] leading-[1.04] font-bold tracking-[-0.03em]">{duration(minutes)}</p>
            <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
              until {clock(START + minutes)} · {SLOT_MINUTES}-min slots · max. {MAX_MINUTES / 60} h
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
        <div className="flex h-7 justify-between gap-[7.3px]" aria-hidden>
          {Array.from({ length: MAX_MINUTES / SLOT_MINUTES }, (_, i) => (
            <span
              key={i}
              className={cn("h-7 flex-1 rounded-[6px]", i < filled ? "bg-progress-fill" : "bg-surface-muted")}
            />
          ))}
        </div>
      </div>

      <div aria-live="polite">
        <InfoCard
          variant="info"
          overline="Estimate"
          title={
            <span className="text-[40px] leading-[1.04] font-bold tracking-[-0.03em] tabular-nums">
              {q ? eur(q.total) : `${eur(low)}–${eur(high)}`}
            </span>
          }
          description={`${duration(minutes)} · ${note}`}
        />
      </div>
    </PhoneScreen>
  )
}
