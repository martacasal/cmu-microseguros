"use client"

import { CtaButton, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { useFrom } from "@/lib/use-from"
import { setOnboarding } from "@/lib/session-store"
import { ImagePlaceholder, OnboardingSkip } from "./_parts"

/** 03.2 Spot reminder · Figma 254:2376 */
export default function SpotReminder() {
  // Opened from Profile (10.4): go back there instead of on to 03.3.
  const from = useFrom()
  const done = from ? href(from) : href("03-3")
  return (
    <PhoneScreen
      title="Reminders"
      left={<RoundButton icon="back" href={from ? href(from) : href("03-1")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton href={done} onClick={() => setOnboarding({ reminders: true })} className="text-center">
            Turn on reminders
          </CtaButton>
          {from ? <TextButton href={done}>Not now</TextButton> : <OnboardingSkip next="03-3" label="Skip" />}
        </>
      }
    >
      <ImagePlaceholder label="notification when you reach your spot" />
      <ScreenTitle muted="when you arrive?">A reminder</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        When you reach your usual spot, we&apos;ll ask if you want to turn it on. You always decide.
      </p>
    </PhoneScreen>
  )
}
