"use client"

import * as React from "react"
import { cn } from "cn"
import { type SportName, ActivityTile, CtaButton, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import {
  ACTIVITIES,
  MAX_MINUTES,
  SLOT_MINUTES,
  duration,
  priceRule,
  type ActivityId,
} from "@/lib/price"
import { activityLabel, hhmm, sessionMinimum, sessionPrice, setSession, useClock, useStore } from "@/lib/session-store"
import { useRouter } from "next/navigation"
import { hrefFrom } from "@/lib/use-from"
import { otherReady } from "../f05/_other"
import { href } from "../types"
import { EstimateCard } from "../estimate-card"
import { BackButton } from "../trail"
import { AccountMode } from "../account-mode"

const TILES: ActivityId[] = [...ACTIVITIES, "other"]
const TILE_LABEL: Record<ActivityId, string> = {
  walking: "Walking",
  running: "Running",
  football: "Football",
  cycling: "Cycling",
  surfing: "Surfing",
  hiking: "Hiking",
  handbike: "Handbike",
  other: "+ Other",
}

/** 01.2 Price simulator · Figma 254:2175 — writes the plan (activity, duration) to the session store. */
export default function PriceSimulator() {
  const router = useRouter()
  const { session } = useStore()
  const now = useClock()
  const { activity, durationMin: minutes } = session
  const isOther = activity === "other"
  const ready = !isOther || otherReady(session.otherName, session.otherRisk)

  // The simulator has no gear choice: it shows the activity and time only.
  const plan = { ...session, gear: false }
  const q = sessionPrice(plan, now)
  const rule = priceRule(q.total, sessionMinimum(plan, now))
  const filled = minutes / SLOT_MINUTES

  return (
    <PhoneScreen
      left={<BackButton fallback={href("01-1")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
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
      <AccountMode kind="new" />
      <ScreenTitle>How much does your activity cost?</ScreenTitle>

      <div className="grid grid-cols-3 gap-1.5">
        {TILES.map((a) => (
          <ActivityTile
            key={a}
            sport={a as SportName}
            selected={activity === a}
            onClick={() =>
              // "+ Other" opens the activity search (05.2), which comes back here with the choice
              a === "other" ? router.push(hrefFrom("05-2", "01-2")) : setSession({ activity: a, gear: false })
            }
            className="h-[84px] rounded-[20px] px-3.5 py-3"
          >
            {a === "other" && isOther && session.otherName ? session.otherName : TILE_LABEL[a]}
          </ActivityTile>
        ))}
      </div>


      <div className="flex flex-col gap-3.5 rounded-[28px] bg-surface-card px-5 py-[18px]">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-0.5">
            <p className="text-[44px] leading-[1.04] font-bold tracking-[-0.03em]">{duration(minutes)}</p>
            <p className="text-[13px] leading-[1.32] font-medium text-text-secondary" suppressHydrationWarning>
              until {hhmm(now + minutes * 60000)}, in {SLOT_MINUTES}-min slots, up to {duration(MAX_MINUTES)}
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
        <EstimateCard
          title={activityLabel(session)}
          when={`${duration(minutes)}, until ${hhmm(now + minutes * 60000)}`}
          total={q.total}
          label={rule.label}
          tags={[rule.tag]}
        />
      )}
    </PhoneScreen>
  )
}
