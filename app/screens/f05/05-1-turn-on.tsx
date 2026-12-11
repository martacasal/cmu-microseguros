"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { SportIcon, type SportName, ActivityTile, CtaButton, DurationBars, RiskBanner, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  ACTIVITIES,
  MAX_MINUTES,
  RISK_LABEL,
  SLOT_MINUTES,
  calculatePrice,
  duration,
  eur,
  gearFor,
  gearName,
  priceRule,
  type ActivityId,
  type RiskLevel,
} from "@/lib/price"
import { activityLabel, hhmm, sessionMinimum, sessionPrice, setSession, startHourOf, useClock, useHomeId, useStore, payWithCredit } from "@/lib/session-store"
import { href } from "../types"
import { BackButton } from "../trail"
import { EstimateCard } from "../estimate-card"
import { UnusualHereSheet, usePlace } from "./_place"
import { KIND_PHRASE, byFit, fitAt } from "@/lib/activity-places"

/** What each activity risks, shown in the risk card. The level comes from lib/price. */
const RISK_NOTE: Record<ActivityId, string> = {
  walking: "trips and falls",
  running: "falls, ankle and knee",
  football: "contact, knee and ankle",
  cycling: "falls and collisions",
  hiking: "terrain, ankle and falls",
  other: "our rating, reviewed by us",
}
const TILE_LABEL: Record<Exclude<ActivityId, "other">, string> = {
  walking: "Walking",
  running: "Running",
  football: "Football",
  cycling: "Cycling",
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
  // what fits where the person is comes first; an unusual pick asks before it's set
  const place = usePlace()
  const [unusual, setUnusual] = React.useState<(typeof ACTIVITIES)[number] | null>(null)
  const gearOn = session.gear
  const gearId = gearFor(activity)
  const q = sessionPrice(session, now)
  const risk = q.risk
  const hour = startHourOf(session, now)
  const gearFee = calculatePrice({ activity, durationMin: minutes, gear: true, startHour: hour, otherRisk: session.otherRisk })
    .breakdown.find((r) => r.key === "gear")!.amount

  const rule = priceRule(q.total, sessionMinimum(session, now))

  return (
    <PhoneScreen
      left={<BackButton fallback={href(home)} />}
      title="Turn on"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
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
        {byFit(ACTIVITIES, (a) => a, place).map((a) => (
          <ActivityTile
            key={a}
            sport={a as SportName}
            selected={activity === a}
            ghost={fitAt(a, place) !== "fits"}
            aria-description={fitAt(a, place) !== "fits" ? `Not usual ${KIND_PHRASE[place.kind]}` : undefined}
            onClick={() => (activity === a || fitAt(a, place) === "fits" ? setSession({ activity: a, gear: false }) : setUnusual(a))}
            className="h-[84px] rounded-[20px] px-3.5 py-3 [&>span:first-child]:size-[22px]"
          >
            {TILE_LABEL[a]}
          </ActivityTile>
        ))}
        {/* selected only while the session is a custom activity, named as typed ("Skate"); otherwise a plain "+ Other" */}
        <Link
          href={href("05-2")}
          aria-current={activity === "other" ? "true" : undefined}
          className={cn(
            "flex h-[84px] flex-col justify-between rounded-[20px] px-3.5 py-3 text-[14px] font-semibold transition-colors",
            activity === "other" ? "bg-surface-accent text-text-on-accent hover:bg-indigo-600" : "bg-surface-card text-text-primary hover:bg-surface-subtle"
          )}
        >
          <SportIcon name="other" className="size-[22px]" />
          <span className="truncate">{activity === "other" ? activityLabel(session) : "+ Other"}</span>
        </Link>
      </div>
      {ACTIVITIES.some((a) => fitAt(a, place) !== "fits") && (
        <p className="-mt-2 text-[13px] leading-[1.32] text-text-secondary">Dashed ones aren&apos;t usual at {place.name}.</p>
      )}
      <RiskBanner
        aria-live="polite"
        tone={risk === "low" ? "info" : "alert"}
        className={cn(
          "flex w-full rounded-[20px] py-2.5 pr-4 pl-2.5 text-[13px] font-semibold [&>span:first-child]:size-[22px]",
          RISK_TONE[risk]
        )}
      >
        {RISK_LABEL[risk]}: {RISK_NOTE[activity]}
      </RiskBanner>
      <div className="flex flex-col gap-3.5 rounded-[28px] bg-surface-card px-5 py-[18px]">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-[44px] leading-[1.04] font-bold tracking-[-0.03em] tabular-nums">{duration(minutes)}</p>
            <p className="text-[13px] leading-[1.32] font-medium text-text-secondary">
              until {hhmm(now + minutes * 60000)}, max {duration(MAX_MINUTES)}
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
            <p className="text-[13px] font-medium text-text-secondary">
              + {eur(gearFee)} for your {gearName(activity)}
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
      <EstimateCard
        title={activityLabel(session)}
        when={`${duration(minutes)}, until ${hhmm(now + minutes * 60000)}`}
        total={q.total}
        toPay={credit > 0 ? payWithCredit(q.total, credit).toPay : undefined}
        label={rule.label}
        tags={[...(credit > 0 ? [`${eur(payWithCredit(q.total, credit).applied)} credit applied`] : []), rule.tag]}
      />
      {unusual && (
        <UnusualHereSheet
          activity={TILE_LABEL[unusual]}
          place={place}
          onClose={() => setUnusual(null)}
          onContinue={() => {
            setSession({ activity: unusual, gear: false })
            setUnusual(null)
          }}
        />
      )}
    </PhoneScreen>
  )
}
