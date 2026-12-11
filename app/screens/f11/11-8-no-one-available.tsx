"use client"

import { CtaButton, MaskIcon, RoundButton, SecondaryButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { useHomeId, useRef5 } from "@/lib/session-store"
import { href } from "../types"
import { BackButton } from "../trail"


/** 11.8 No one available · Figma 254:3585 */
export default function NoOneAvailable() {
  const ref = useRef5("PL")
  const home = useHomeId()
  return (
    <PhoneScreen
      left={<BackButton fallback={href("11-7")} />}
      title="Chat"
      right={<RoundButton variant="sos" href={href("11-1")} aria-label="SOS">SOS</RoundButton>}
      footer={
        <>
          <CtaButton href={href(home)} className="text-center">
            Call me in the next 15 min
          </CtaButton>
          <SecondaryButton href="tel:+351220247247">Call the 24h line now</SecondaryButton>
        </>
      }
    >
      <span className="flex size-24 items-center justify-center rounded-full bg-surface-inverse text-text-inverse">
        <MaskIcon src="/icons/f11/clock.svg" width={40} height={40} />
      </span>
      <ScreenTitle size={32}>No one free on chat right now</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">Your request is logged (no. {ref}). We&apos;ll call you back.</p>
      <div className="rounded-[28px] bg-surface-muted p-[18px] text-[14px] leading-[1.32] font-medium">
        Current wait on the 24h line: 2 min. If it&apos;s serious, call 112.
      </div>
    </PhoneScreen>
  )
}
