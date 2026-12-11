"use client"

import { CtaButton, Icon, InfoCard, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur } from "@/lib/price"
import { activityLabel, clearSession, usedPrice, useSessionView } from "@/lib/session-store"
import { href } from "../types"

/**
 * 09.1 Ended early · Figma 254:3148 — receipt from the store: minutes actually used, what they cost,
 * and the rest of what was paid kept as credit (unused minutes stay as credit, no expiry).
 */
export default function EndedEarly() {
  const { session, usedMin } = useSessionView()
  const used = Math.max(1, Math.round(usedMin))
  const charged = usedPrice(session, usedMin).total
  const credit = Math.max(0, Math.round((session.price - charged) * 100) / 100)
  const share = session.durationMin ? Math.min(1, usedMin / session.durationMin) : 0
  return (
    <PhoneScreen
      title={<span className="font-medium">Receipt</span>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton variant="end" href={href("04-2")} onClick={() => clearSession()} className="justify-center text-center">
            Done
          </CtaButton>
          <TextButton href={href("11-5")}>I had a problem</TextButton>
        </>
      }
    >
      <div className="flex size-24 items-center justify-center rounded-full bg-surface-info text-surface-brand">
        <Icon name="check" box={44} />
      </div>
      <ScreenTitle size={44}>Cover ended</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        {activityLabel(session)} at {session.place}. You paid {eur(session.price)} upfront; this is what it cost.
      </p>
      <div className="flex gap-2">
        <InfoCard variant="brand" className="h-[120px] flex-1" overline="It cost">
          <span className="text-[40px] leading-[1.04] font-bold tracking-[-0.03em]">{eur(charged)}</span>
        </InfoCard>
        <InfoCard className="h-[120px] flex-1" overline="Kept as credit">
          <span className="text-[40px] leading-[1.04] font-bold tracking-[-0.03em]">{eur(credit)}</span>
        </InfoCard>
      </div>
      <div className="flex items-center gap-2.5 rounded-[28px] bg-surface-card px-5 py-[18px]">
        <p className="w-[108px] shrink-0 text-[14px] leading-[1.32] font-medium">Time used</p>
        <div className="relative h-2 flex-1 overflow-hidden rounded-[4px] bg-progress-track">
          <div className="absolute inset-y-0 left-0 rounded-[4px] bg-progress-fill" style={{ width: `${share * 100}%` }} />
        </div>
        <p className="shrink-0 text-[13px] leading-[1.32] font-semibold text-text-secondary">
          {used} of {session.durationMin} min
        </p>
      </div>
      <p className="text-[12px] leading-[1.32] font-medium text-text-secondary">
        {used < 60 ? `Every session is billed for at least ${duration(60)}. ` : ""}Credit has no expiry date and is used first next
        time. Your invoice is in History.
      </p>
    </PhoneScreen>
  )
}
