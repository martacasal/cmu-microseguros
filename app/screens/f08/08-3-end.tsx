"use client"

import { useRouter } from "next/navigation"
import { CtaButton, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { endSession } from "@/lib/session-store"
import { href } from "../types"
import { BottomSheet, SessionTopBar, SmallTitle, TimerRing, useAutoEndRedirect, useSessionNumbers } from "./_parts"

/** 08.3 End · Figma 254:3083 — ending now closes the session; the receipt (09.1) shows minutes used. */
export default function End() {
  const router = useRouter()
  const n = useSessionNumbers()
  useAutoEndRedirect()
  return (
    <PhoneScreen header={false} contentClassName="pt-0">
      <SessionTopBar />
      <TimerRing size={200} stroke={16} progress={n.progress} time={n.time} caption="left" timeSize={44} />
      <BottomSheet>
        <SmallTitle inline muted="now?">End</SmallTitle>
        <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
          Cover ends now. You pay for the time used: {n.endNowLabel} instead of {n.paidLabel} (every session counts at least 1 h). The rest stays as credit.
        </p>
        <CtaButton
          variant="end"
          onClick={() => {
            endSession()
            router.push(href("09-1"))
          }}
          className="justify-center text-center"
        >
          Yes, end now
        </CtaButton>
        <TextButton href={href("08-1")}>Stay covered</TextButton>
      </BottomSheet>
    </PhoneScreen>
  )
}
