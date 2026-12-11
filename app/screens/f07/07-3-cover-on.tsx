"use client"

import Link from "next/link"
import { CtaButton, MaskIcon, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur, gearFor } from "@/lib/price"
import { activityLabel, hhmm, profileComplete, useRef5, useSessionView } from "@/lib/session-store"
import { href } from "../types"

/**
 * 07.3 Cover on · Figma 254:3005 — the session just paid for, from the store. This is when the person
 * heads out, so what to do if they get hurt, the policy number and the cover come first.
 */
export default function CoverOn() {
  const { session, state } = useSessionView()
  // The profile set-up is part of the experience: until it's done, it is the only way on.
  const setupDone = profileComplete(state.onboarding)
  const policy = useRef5("PL")
  // location was already answered on the quote, so the set-up starts at the next step
  const setupStart = state.onboarding.location ? "03-2" : "03-1"
  const start = session.startTime
  const end = session.endTime
  const rows: [string, string][] = [
    ["Policy", policy],
    ["Activity", activityLabel(session)],
    ["Place", session.place],
    ["Duration", duration(session.durationMin)],
    ...(gearFor(session.activity) ? ([["Gear", session.gear ? "Covered" : "Not covered"]] as [string, string][]) : []),
    ["Started", start ? hhmm(start) : "—"],
    ["Paid", `${eur(Math.round((session.price - session.creditUsed) * 100) / 100)} with ${session.paymentMethod}`],
    ...(session.creditUsed > 0 ? ([["Credit used", eur(session.creditUsed)]] as [string, string][]) : []),
  ]
  return (
    <PhoneScreen
      tone="inverse"
      pinFooter
      left={setupDone ? <RoundButton variant="inverse" icon="close" href={href("04-3")} aria-label="Close" /> : <span />}
      // SOS from the first second of cover: what to do if you get hurt is always one tap away
      right={
        <RoundButton variant="sos" href={href("11-1")} aria-label="SOS">
          SOS
        </RoundButton>
      }
      footer={
        setupDone ? (
          <CtaButton variant="inverse" href={href("08-1")}>
            View session
          </CtaButton>
        ) : (
          <>
            <CtaButton variant="inverse" href={href(setupStart)}>
              Set up your profile in 2 min
            </CtaButton>
            <TextButton href={href("08-1")} className="text-text-inverse hover:bg-surface-inverse-raised">
              Not now, view my session
            </TextButton>
          </>
        )
      }
    >
      <span className="flex size-24 items-center justify-center rounded-full bg-surface-info text-surface-brand">
        <MaskIcon src="/icons/f07/check-big.svg" width={44} height={44} box={44} />
      </span>
      <ScreenTitle size={44} tone="inverse" muted={end ? `until ${hhmm(end)}` : undefined}>
        You&apos;re covered
      </ScreenTitle>
      <Link
        href={href("11-1")}
        className="flex items-center gap-3 rounded-[28px] bg-surface-danger-subtle px-5 py-4 text-text-primary transition-opacity hover:opacity-90"
      >
        <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-danger text-[14px] font-bold text-text-inverse">
          SOS
        </span>
        <span className="flex flex-1 flex-col leading-[1.32]">
          <span className="text-[16px] font-semibold">If you get hurt</span>
          <span className="text-[14px] font-medium text-text-secondary">Call 112 if it&apos;s serious, then tap SOS in the app.</span>
        </span>
        <span aria-hidden className="text-[20px] text-text-secondary">›</span>
      </Link>
      <div className="flex flex-col rounded-[28px] bg-surface-inverse-raised px-5 py-1.5 text-[15px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4 border-b border-text-inverse/10 py-[13px] last:border-b-0">
            <span className="text-text-inverse-muted">{label}</span>
            <span className="text-right font-semibold text-text-inverse">{value}</span>
          </div>
        ))}
      </div>
      <Link href={href("06-2")} className="flex min-h-11 items-center text-[15px] font-semibold text-text-inverse underline underline-offset-2">
        See what&apos;s covered
      </Link>
      <p className="text-[13px] leading-[1.32] font-medium text-text-inverse-muted">
        We&apos;ll remind you 15 min before the end. It switches off by itself.
      </p>
    </PhoneScreen>
  )
}
