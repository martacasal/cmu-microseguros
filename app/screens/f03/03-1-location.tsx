"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, RoundButton, ScreenTitle, SecondaryButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setOnboarding, setSession, useStore } from "@/lib/session-store"
import { TrailBackButton } from "../trail"
import { href } from "../types"
import { ImagePlaceholder, OnboardingSkip } from "./_parts"
import { PlacesSheet } from "./places-sheet"

/** 03.1 Location · Figma 254:2359 — first step of the optional profile set-up. */
export default function Location() {
  const router = useRouter()
  const { session } = useStore()
  const [choosing, setChoosing] = React.useState(false)
  return (
    <PhoneScreen
      title="Location"
      left={<TrailBackButton current="03-1" fallback="07-3" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <>
          <CtaButton href={href("03-2")} onClick={() => setOnboarding({ location: "allowed" })} className="text-center">
            Allow location
          </CtaButton>
          <SecondaryButton onClick={() => setChoosing(true)}>Choose place manually</SecondaryButton>
          <OnboardingSkip next="03-2" />
        </>
      }
    >
      <ImagePlaceholder label="map · nearby spots" />
      <ScreenTitle muted="usually train?">Where do you</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        We use your location to confirm where you train. Only while you&apos;re covered.
      </p>
      {choosing && (
        <PlacesSheet
          value={session.place}
          onClose={() => setChoosing(false)}
          onPick={(place) => {
            setSession({ place })
            setOnboarding({ location: "manual" })
            router.push(href("03-2"))
          }}
        />
      )}
    </PhoneScreen>
  )
}
