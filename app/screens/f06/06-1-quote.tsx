"use client"

import * as React from "react"
import { CtaButton, InfoCard, RoundButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { COVER_LIMITS, duration, eur, eur0, gearCoveredValue, gearFor, gearName } from "@/lib/price"
import { activityLabel, hhmm, sessionPrice, setSession, useClock, useStore, payWithCredit } from "@/lib/session-store"
import { useZone } from "@/lib/use-zone"
import { ZONE } from "@/lib/price"
import { BackButton } from "../trail"
import { href } from "../types"
import { CoverList, LocationCard, PriceBars } from "./_parts"

/** 06.1 Quote · Figma 254:2803 — everything comes from the session store and lib/price. */
export default function Quote() {
  const { session, credit } = useStore()
  const now = useClock()
  const loc = useZone()
  React.useEffect(() => {
    if (loc.status === "locating") return
    if (session.zone !== loc.zone || session.coords?.lat !== loc.coords?.lat) setSession({ zone: loc.zone, coords: loc.coords ?? null })
  }, [loc.status, loc.zone, loc.coords, session.zone, session.coords])
  const q = sessionPrice(session, now)
  const pay = payWithCredit(q.total, credit)
  const start = session.startTime ?? now
  const end = start + session.durationMin * 60000
  const share = (n: number) => (q.total ? Math.min(1, n / q.total) : 0)
  const gearId = session.gear ? gearFor(session.activity) : null

  return (
    <PhoneScreen
      left={<BackButton fallback={href("05-1")} />}
      title="Quote"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      pinFooter
      footer={
        <>
          <CtaButton href={href("07-1")} onClick={() => setSession({ status: "quoted" })} price={eur(pay.toPay)}>
            Continue to payment
          </CtaButton>
          <p className="text-center text-[12px] leading-[1.32] font-medium text-text-secondary">
            You&apos;re only charged when you confirm the payment.
          </p>
        </>
      }
    >
      <div className="flex flex-col gap-1">
        <p className="text-[15px] leading-[1.32] font-semibold" suppressHydrationWarning>
          {activityLabel(session)} at {session.place}
        </p>
        <p className="text-[13px] leading-[1.32] font-medium text-text-secondary" suppressHydrationWarning>
          Today, {hhmm(start)} to {hhmm(end)}, {duration(session.durationMin)}
        </p>
      </div>
      <div className="flex flex-col gap-1.5 py-1">
        <p className="text-[72px] leading-[1.04] font-bold tracking-[-0.03em] text-indigo-500 tabular-nums">{eur(pay.toPay)}</p>
        <p className="text-[14px] leading-[1.32] font-medium text-text-secondary">
          {pay.applied > 0
            ? `${eur(q.total)} minus ${eur(pay.applied)} credit. You pay this now; end early and the rest stays as credit (at least 1h00 counts).`
            : "You pay this now. End early and the rest stays as credit (at least 1h00 counts)."}
        </p>
      </div>
      <CoverList
        href={href("06-2")}
        covered={[
          { label: "Medical treatment", detail: `up to ${eur0(COVER_LIMITS.treatment)}` },
          { label: "Disability", detail: `up to ${eur0(COVER_LIMITS.disability)}` },
          ...(gearId ? [{ label: `${gearName(session.activity)![0].toUpperCase()}${gearName(session.activity)!.slice(1)}`, detail: `up to ${eur(gearCoveredValue(gearId))}` }] : []),
        ]}
        notCovered={[
          { label: "Outside your slot", detail: `before ${hhmm(start)}, after ${hhmm(end)}` },
          { label: "Federation athletes", detail: `not covered for ${activityLabel(session).toLowerCase()}` },
          ...(gearId ? [{ label: "Clothing and shoes", detail: "never covered" }] : []),
        ]}
      />
      <InfoCard variant="info" overline="If you get hurt" title="Call 112 if it's serious, then tap SOS" titleSize={18}>
        A person from our team helps you with the next steps, day and night. You don&apos;t need to know your policy number.
      </InfoCard>
      <LocationCard
        lat={session.coords?.lat ?? 38.7251}
        lng={session.coords?.lng ?? -9.1498}
        note={
          session.coords
            ? `${ZONE[session.zone].label}${session.zone === "urban" ? "" : ` ×${ZONE[session.zone].factor}`}. Your position sets the price.`
            : "Location unavailable, so we use the urban rate."
        }
      />
      <PriceBars
        title="Why this price"
        href={href("06-3")}
        rows={q.breakdown
          .filter((r) => (r.key !== "gear" || gearId) && (r.key !== "zone" || r.amount > 0))
          .map((r) => ({ label: r.label, fill: r.amount ? Math.max(share(r.amount), 0.04) : 0, value: eur(r.amount) }))}
      />
    </PhoneScreen>
  )
}
