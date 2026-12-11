"use client"

import { InfoCard, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur, RISK_LABEL } from "@/lib/price"
import { activityLabel, sessionPrice, useClock, useStore } from "@/lib/session-store"
import { href } from "../types"
import { PriceBars } from "./_parts"
import { BackButton } from "../trail"

/**
 * 06.3 Why this price · Figma 254:2876 — the same breakdown as the quote; the rows add up to the total.
 * Design note (was "[V]" on screen): confirm with the insurer that age and fitness never affect the price.
 */
export default function WhyThisPrice() {
  const { session } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  const rows = q.breakdown.filter((r) => r.key !== "minimum" || r.amount > 0)
  const share = (n: number) => (q.total ? Math.min(1, n / q.total) : 0)
  return (
    <PhoneScreen
      left={<BackButton fallback={href("06-1")} />}
      title="Why this price"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
    >
      <ScreenTitle>Why this price?</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        {activityLabel(session)} · {duration(session.durationMin)} · {RISK_LABEL[q.risk].toLowerCase()}
      </p>
      <PriceBars
        title={`Total ${eur(q.total)}`}
        rows={rows.map((r) => ({ label: r.label, fill: r.amount ? Math.max(share(r.amount), 0.04) : 0, value: eur(r.amount) }))}
      />
      <InfoCard variant="brand" title="What doesn't count" description="Your age and fitness don't change the price." />
      <p className="text-[12px] leading-[1.32] font-medium text-text-secondary">
        Explanation generated automatically from the insurer&apos;s rules.
      </p>
    </PhoneScreen>
  )
}
