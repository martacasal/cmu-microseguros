"use client"

import { CtaButton, RoundButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { placeCoords } from "@/lib/places"
import { duration, eur, gearCoveredValue, gearFor, gearName } from "@/lib/price"
import { activityLabel, hhmm, sessionPrice, setSession, useClock, useStore, payWithCredit } from "@/lib/session-store"
import { TrailBackButton } from "../trail"
import { href } from "../types"
import { CoverItem, LocationCard, PriceBars } from "./_parts"

/** 06.1 Quote · Figma 254:2803 — everything comes from the session store and lib/price. */
export default function Quote() {
  const { session, credit } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  const pay = payWithCredit(q.total, credit)
  const start = session.startTime ?? now
  const end = start + session.durationMin * 60000
  const share = (n: number) => (q.total ? Math.min(1, n / q.total) : 0)
  const gearId = session.gear ? gearFor(session.activity) : null
  const pos = placeCoords(session.place)

  return (
    <PhoneScreen
      left={<TrailBackButton current="06-1" fallback="05-1" />}
      title="Quote"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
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
      <p className="text-[11px] leading-[1.32] font-semibold tracking-[0.06em] text-text-secondary uppercase" suppressHydrationWarning>
        {activityLabel(session)} · Today, {hhmm(start)} to {hhmm(end)}
      </p>
      <p className="text-[80px] leading-[1.04] font-bold tracking-[-0.03em] text-indigo-500 tabular-nums">{eur(q.total)}</p>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        for {duration(session.durationMin)}. Unused minutes stay as credit.
      </p>
      {pay.applied > 0 && (
        <p className="w-fit rounded-2xl bg-surface-info px-3 py-[7px] text-[13px] leading-[1.32] font-semibold text-text-primary">
          − {eur(pay.applied)} credit from your last session · you pay {eur(pay.toPay)}
        </p>
      )}
      <div className="flex gap-2">
        <CoverItem
          covered
          title="Covered"
          className="h-40 flex-1"
          footer={gearId ? `${gearName(session.activity)![0].toUpperCase()}${gearName(session.activity)!.slice(1)} up to ${eur(gearCoveredValue(gearId))}` : undefined}
        >
          Medical treatment
          <br />
          Disability
          {gearId && (
            <>
              <br />
              Gear
            </>
          )}
        </CoverItem>
        <CoverItem covered={false} title="Not covered" className="h-40 flex-1" footer="See all ›" href={href("06-2")}>
          Outside your slot
          <br />
          Federation events
        </CoverItem>
      </div>
      <PriceBars
        title="Why this price"
        href={href("06-3")}
        rows={q.breakdown
          .filter((r) => r.key !== "gear" || gearId)
          .map((r) => ({ label: r.label, fill: r.amount ? Math.max(share(r.amount), 0.04) : 0, value: eur(r.amount) }))}
      />
      <LocationCard lat={pos.lat} lng={pos.lng} note={`${session.place}, Porto · used only to confirm where you train.`} />
    </PhoneScreen>
  )
}
