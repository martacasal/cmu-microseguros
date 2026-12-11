"use client"

import * as React from "react"
import { CtaButton, RiskBanner, SecondaryButton, TextButton } from "@/components/pulse"
import { KIND_PHRASE, placeOf, type Place } from "@/lib/activity-places"
import { setOnboarding, setSession, useStore } from "@/lib/session-store"
import { PlacesSheet } from "../f03/places-sheet"

/** Where the person is, for sorting and checking activities: the place on the session. */
export function usePlace(): Place {
  const { session } = useStore()
  return placeOf(session.place, session.zone)
}

/**
 * Asked when an activity isn't usual where the person is ("Golf at the beach?"). Cover is for the
 * activity at the place it's turned on, so doing it somewhere unusual can make a claim invalid: say
 * so plainly, offer to change the place first, and let them carry on knowing that.
 */
export function UnusualHereSheet({
  activity,
  place,
  onContinue,
  onClose,
}: {
  activity: string
  place: Place
  onContinue: () => void
  onClose: () => void
}) {
  const { session } = useStore()
  const [choosing, setChoosing] = React.useState(false)
  if (choosing)
    return (
      <PlacesSheet
        value={session.place}
        onClose={() => setChoosing(false)}
        onPick={(name) => {
          setSession({ place: name, coords: null, zone: "urban" })
          setOnboarding({ location: "manual" })
          setChoosing(false)
          onClose()
        }}
      />
    )
  return (
    <>
      <div aria-hidden onClick={onClose} className="fixed inset-0 z-40 bg-surface-inverse/50" />
      <div
        role="dialog"
        aria-label={`${activity} ${KIND_PHRASE[place.kind]}?`}
        className="fixed inset-x-0 bottom-0 z-50 flex flex-col gap-3 rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl"
      >
        <span aria-hidden className="mx-auto h-[5px] w-10 shrink-0 rounded-[3px] bg-border-subtle" />
        <p className="font-title text-[28px] leading-[1.04] font-bold tracking-[-0.005em] text-balance">
          {activity} {KIND_PHRASE[place.kind]}?
        </p>
        <p className="text-[15px] leading-[1.32] text-text-secondary">
          You&apos;re at {place.name}, and {activity.toLowerCase()} isn&apos;t usually done {KIND_PHRASE[place.kind]}.
        </p>
        <RiskBanner className="w-full items-start rounded-[20px] py-2.5 pr-4 pl-2.5 text-[13px] leading-[1.32] font-semibold [&>span:first-child]:size-[22px] [&>span:first-child]:shrink-0">
          <span>
            Your cover may not be valid. We cover the activity at the place you turn it on, so if you get hurt doing it somewhere
            unusual, a claim may be refused.
          </span>
        </RiskBanner>
        <CtaButton onClick={() => setChoosing(true)} className="text-center">
          Change place
        </CtaButton>
        <SecondaryButton onClick={onContinue}>Turn on here anyway</SecondaryButton>
        <TextButton onClick={onClose}>Cancel</TextButton>
      </div>
    </>
  )
}
