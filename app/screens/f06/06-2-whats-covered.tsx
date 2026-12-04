"use client"

import { RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { COVER_LIMITS, eur, eur0, gearCoveredValue, gearFor, gearName } from "@/lib/price"
import { hhmm, useClock, useStore } from "@/lib/session-store"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { CoverItem } from "./_parts"

/**
 * 06.2 What's covered and not · Figma 254:2844
 * Design note (was "[V]" on screen): third-party liability is to be confirmed with the insurer.
 */
export default function WhatsCovered() {
  const { session } = useStore()
  const now = useClock()
  const start = session.startTime ?? now
  const end = start + session.durationMin * 60000
  const gearId = session.gear ? gearFor(session.activity) : null
  return (
    <PhoneScreen
      left={<RoundButton icon="back" href={href("06-1")} aria-label="Back" />}
      title="What's covered"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-2.5"
      footer={<TextButton href={href("06-4")}>Read the full terms</TextButton>}
    >
      <ScreenTitle size={32} muted="this session">
        Covered
      </ScreenTitle>
      <div className="flex gap-2">
        <CoverItem covered title="Medical treatment" className="h-[120px] flex-1">
          appointments, tests, up to {eur0(COVER_LIMITS.treatment)}
        </CoverItem>
        <CoverItem covered title="Disability" className="h-[120px] flex-1">
          lump sum up to {eur0(COVER_LIMITS.disability)} if there are lasting effects
        </CoverItem>
      </div>
      {gearId && (
        <CoverItem covered title="Gear (you chose it)">
          Damage or theft of your {gearName(session.activity)} during the activity, up to {eur(gearCoveredValue(gearId))}.
        </CoverItem>
      )}
      <p className="text-[11px] leading-[1.32] font-semibold tracking-[0.06em] text-text-secondary uppercase">Not covered</p>
      <div className="flex gap-2">
        <CoverItem covered={false} title="Outside your slot" className="h-[120px] flex-1">
          <span suppressHydrationWarning>before {hhmm(start)} or after {hhmm(end)}</span>
        </CoverItem>
        <CoverItem covered={false} title="Federation" className="h-[120px] flex-1">
          federation events and training
        </CoverItem>
      </div>
    </PhoneScreen>
  )
}
