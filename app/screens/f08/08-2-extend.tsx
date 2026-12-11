"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Chip, CtaButton, DataRow, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { MAX_MINUTES, eur } from "@/lib/price"
import { extendSession, extensionCost, hhmm } from "@/lib/session-store"
import { href } from "../types"
import { BottomSheet, EXTEND_OPTIONS, SessionTopBar, SmallTitle, TimerRing, useAutoEndRedirect, useSessionNumbers } from "./_parts"

const noop = () => () => {}
/** The option picked on 08.1 (?min=30|60). */
function useInitialMinutes() {
  return React.useSyncExternalStore(
    noop,
    () => Number(new URLSearchParams(window.location.search).get("min")) || EXTEND_OPTIONS[0].minutes,
    () => EXTEND_OPTIONS[0].minutes
  )
}

/** 08.2 Extend · Figma 254:3054 — new end time and extra cost from the store and lib/price. */
export default function Extend() {
  const router = useRouter()
  const n = useSessionNumbers()
  useAutoEndRedirect()
  const initial = useInitialMinutes()
  const [picked, setPicked] = React.useState<number | null>(null)
  const minutes = picked ?? initial
  // Cover lasts at most 4h00 in total.
  const room = MAX_MINUTES - n.session.durationMin
  const options = EXTEND_OPTIONS.filter((o) => o.minutes <= room)
  const valid = options.some((o) => o.minutes === minutes)
  const extra = extensionCost(n.session, minutes)
  const newEnd = n.session.endTime ? hhmm(n.session.endTime + minutes * 60000) : "—"

  return (
    <PhoneScreen header={false} logo={false} contentClassName="pt-0">
      <SessionTopBar />
      <TimerRing size={200} stroke={16} progress={n.progress} time={n.time} caption="left" timeSize={44} />
      <BottomSheet>
        <SmallTitle>Extend your session</SmallTitle>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          {room > 0 ? "No gap in cover." : "You've reached the 4h00 maximum for one session."}
        </p>
        <div className="flex w-full flex-wrap gap-2">
          {options.map((o) => (
            <Chip key={o.label} selected={minutes === o.minutes} onClick={() => setPicked(o.minutes)}>
              {o.label}
            </Chip>
          ))}
        </div>
        {valid && (
          <div className="flex w-full flex-col rounded-[28px] bg-surface-card px-5 py-1.5">
            <DataRow label="New end time" value={newEnd} />
            <DataRow label="Extra cost" value={extra > 0 ? `+ ${eur(extra)}` : "Free"} />
            <DataRow label="Most you pay" value={eur(n.session.price + extra)} />
          </div>
        )}
        {valid && (
          <p className="w-full text-[14px] leading-[1.32] text-text-secondary">
            {extra > 0
              ? "Same price per minute. Unused minutes still come back as credit."
              : `The longer session still costs the ${n.paidLabel} minimum, so the extra time is free.`}
          </p>
        )}
        <CtaButton
          variant="accent"
          disabled={!valid}
          price={valid ? (extra > 0 ? `+ ${eur(extra)}` : "Free") : undefined}
          onClick={() => {
            extendSession(minutes)
            router.push(href("08-1"))
          }}
        >
          Confirm
        </CtaButton>
        <TextButton href={href("08-1")}>Cancel</TextButton>
      </BottomSheet>
    </PhoneScreen>
  )
}
