"use client"

import { CtaButton, InfoCard, MaskIcon, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur, gearFor } from "@/lib/price"
import { activityLabel, hhmm, useSessionView } from "@/lib/session-store"
import { href } from "../types"
import { hrefFrom } from "@/lib/use-from"

/** 07.3 Cover on · Figma 254:3005 — the session just paid for, from the store. */
export default function CoverOn() {
  const { session } = useSessionView()
  const start = session.startTime
  const end = session.endTime
  const rows: [string, string][] = [
    ["Activity", activityLabel(session)],
    ["Place", session.place],
    ["Duration", duration(session.durationMin)],
    ...(gearFor(session.activity) ? ([["Gear", session.gear ? "Covered" : "Not covered"]] as [string, string][]) : []),
    ["Started", start ? hhmm(start) : "—"],
    ["Paid", `${eur(session.price)} · ${session.paymentMethod}`],
  ]
  return (
    <PhoneScreen
      tone="inverse"
      left={<RoundButton variant="inverse" icon="close" href={href("04-3")} aria-label="Close" />}
      right={<RoundButton variant="inverse" icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton variant="inverse" href={href("08-1")}>
            View session
          </CtaButton>
          <TextButton href={hrefFrom("03-3", "07-3")} className="text-text-inverse hover:bg-surface-inverse-raised">
            Add emergency contact
          </TextButton>
        </>
      }
    >
      <span className="flex size-24 items-center justify-center rounded-full bg-surface-info text-surface-brand">
        <MaskIcon src="/icons/f07/check-big.svg" width={44} height={44} box={44} />
      </span>
      <ScreenTitle size={42} tone="inverse" muted={end ? `until ${hhmm(end)}` : undefined}>
        You&apos;re covered
      </ScreenTitle>
      <div className="flex flex-col rounded-[28px] bg-surface-inverse-raised px-5 py-1.5 text-[15px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4 border-b border-text-inverse/10 py-[13px] last:border-b-0">
            <span className="text-text-inverse-muted">{label}</span>
            <span className="text-right font-semibold text-text-inverse">{value}</span>
          </div>
        ))}
      </div>
      <InfoCard
        variant="info"
        overline="Optional"
        title="Set up your profile (2 min)"
        titleSize={17}
        description="Usual place, reminders, emergency contact and the insurance you already have."
        href={href("03-1")}
      />
      <p className="text-[12px] leading-[1.32] font-medium text-text-inverse-muted">
        We&apos;ll remind you 15 min before the end. It switches off by itself.
      </p>
    </PhoneScreen>
  )
}
