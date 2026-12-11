"use client"

import * as React from "react"
import { Chip, LinkOrButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { EXTEND_OPTIONS, SessionTopBar, SmallTitle, TimerRing, useAutoEndRedirect, useSessionNumbers } from "./_parts"

/** 08.1 Active session · Figma 254:3027 — covered pill, timer ring and costs, all live from the store. */
export default function ActiveSession() {
  const [extend, setExtend] = React.useState<number>(EXTEND_OPTIONS[0].minutes)
  const n = useSessionNumbers()
  useAutoEndRedirect()
  return (
    <PhoneScreen header={false} logo={false} contentClassName="pt-0">
      <SessionTopBar />
      <div className="flex flex-col gap-3">
        <TimerRing size={260} stroke={20} progress={n.progress} time={n.time} caption={`left, ends at ${n.end}`} timeSize={60} />
        <SmallTitle muted={`of ${n.paidLabel} paid`}>{n.endNowLabel} if you end now</SmallTitle>
        <p className="text-[11px] leading-[1.32] font-semibold tracking-[0.06em] text-text-secondary">EXTEND</p>
        <div className="flex flex-wrap gap-2">
          {EXTEND_OPTIONS.map((o) => (
            <Chip key={o.label} selected={extend === o.minutes} onClick={() => setExtend(o.minutes)}>
              {o.label}
            </Chip>
          ))}
        </div>
        <div className="flex gap-2">
          <LinkOrButton
            href={`${href("08-2")}?min=${extend}`}
            className="flex h-14 flex-1 items-center justify-center rounded-full bg-surface-accent text-[16px] font-semibold text-text-on-accent transition-colors hover:bg-indigo-600"
          >
            Extend
          </LinkOrButton>
          <LinkOrButton
            href={href("08-3")}
            className="flex h-14 flex-1 items-center justify-center rounded-full bg-surface-warning text-[16px] font-semibold text-text-primary transition-colors hover:bg-surface-warning/85"
          >
            End
          </LinkOrButton>
        </div>
        <p className="text-center text-[12px] leading-[1.32] font-medium text-text-secondary">
          Every session counts at least 1h00. After that you pay by the minute, and unused minutes stay as credit.
        </p>
      </div>
    </PhoneScreen>
  )
}
