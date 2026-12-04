"use client"

import * as React from "react"
import { cn } from "cn"
import { type SportName, ActivityTile, CtaButton, InfoCard, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  ACTIVITIES,
  MAX_MINUTES,
  MIN_MINUTES,
  RISK_LABEL,
  RISK_LEVEL_FACTOR,
  SLOT_MINUTES,
  duration,
  eur,
  type ActivityId,
} from "@/lib/price"
import { activityLabel, hhmm, sessionPrice, setSession, useClock, useStore } from "@/lib/session-store"
import { OtherActivityFields, otherReady } from "../f05/_other"
import { href } from "../types"

const TILES: ActivityId[] = [...ACTIVITIES, "other"]
const TILE_LABEL: Record<ActivityId, string> = {
  running: "Running",
  football: "Football",
  cycling: "Cycling",
  surfing: "Surfing",
  hiking: "Hiking",
  other: "+ Other",
}

/** 01.2 Price simulator · Figma 254:2175 — writes the plan (activity, duration) to the session store. */
export default function PriceSimulator() {
  const { session } = useStore()
  const now = useClock()
  const { activity, durationMin: minutes } = session
  const isOther = activity === "other"
  const ready = !isOther || otherReady(session.otherName, session.otherRisk)

  // The simulator has no gear choice: it shows the activity and time only.
  const plan = { ...session, gear: false }
  const q = sessionPrice(plan, now)
  const filled = minutes / SLOT_MINUTES
  const riskText = `${RISK_LABEL[q.risk]} ×${RISK_LEVEL_FACTOR[q.risk]}`
  const note =
    q.breakdown.some((r) => r.key === "minimum")
      ? `${riskText} · includes the ${eur(2.5)} minimum.`
      : q.billedMinutes > minutes
        ? `${riskText} · billed for at least ${MIN_MINUTES / 60} h.`
        : `${riskText} · billed by the minute; unused minutes stay as credit.`

  return (
    <PhoneScreen
      left={<RoundButton icon="back" href={href("01-1")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
      footer={
        <CtaButton
          href={ready ? href("02-1") : undefined}
          disabled={!ready}
          className="text-center"
        >
          Continue
        </CtaButton>
      }
    >
      <ScreenTitle muted="your workout cost?">How much does</ScreenTitle>

      <div className="grid grid-cols-3 gap-1.5">
        {TILES.map((a) => (
          <ActivityTile
            key={a}
            sport={a as SportName}
            selected={activity === a}
            onClick={() => setSession({ activity: a, gear: false })}
            className="h-[84px] rounded-[24px] px-3.5 py-3"
          >
            {TILE_LABEL[a]}
          </ActivityTile>
        ))}
      </div>

      {isOther && (
        <OtherActivityFields
          name={session.otherName}
          risk={session.otherRisk}
          onName={(otherName) => setSession({ otherName, otherRisk: null })}
          onRisk={(otherRisk) => setSession({ otherRisk })}
        />
      )}

      <div className="flex flex-col gap-3.5 rounded-[28px] bg-surface-card px-5 py-[18px]">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-[44px] leading-[1.04] font-bold tracking-[-0.03em]">{duration(minutes)}</p>
            <p className="text-[13px] leading-[1.32] font-medium text-text-secondary" suppressHydrationWarning>
              until {hhmm(now + minutes * 60000)} · {SLOT_MINUTES}-min slots · max. {MAX_MINUTES / 60} h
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
        <div className="flex h-7 justify-between gap-[7.3px]" aria-hidden>
          {Array.from({ length: MAX_MINUTES / SLOT_MINUTES }, (_, i) => (
            <span key={i} className={cn("h-7 flex-1 rounded-[6px]", i < filled ? "bg-progress-fill" : "bg-surface-muted")} />
          ))}
        </div>
      </div>

      {ready && (
        <div aria-live="polite">
          <InfoCard
            variant="info"
            overline={`Estimate · ${activityLabel(session)}`}
            title={
              <span className="text-[40px] leading-[1.04] font-bold tracking-[-0.03em] tabular-nums">{eur(q.total)}</span>
            }
            description={`${duration(minutes)} · ${note}`}
          />
        </div>
      )}
    </PhoneScreen>
  )
}
