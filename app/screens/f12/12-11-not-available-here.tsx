"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { setOnboarding, setSession, useStore } from "@/lib/session-store"
import { PlacesSheet } from "../f03/places-sheet"
import { href } from "../types"
import { ExceptionScreen } from "./_parts"

/**
 * 12.11 Not available here — a water activity picked far from any water (sea, river or reservoir).
 * The one hard rule of lib/activity-places: everything else is only sorted or asked about. The way
 * on is to pick the place where it happens, or another activity.
 */
function NotAvailableHereInner() {
  const router = useRouter()
  const params = useSearchParams()
  const { session } = useStore()
  const activity = params.get("activity") || "Surfing"
  const [choosing, setChoosing] = React.useState(false)
  return (
    <ExceptionScreen
      back={href("05-2")}
      icon="pinoff"
      tone="warning"
      title={`${activity} isn't available`}
      muted={`at ${session.place}`}
      body={`There's no water near ${session.place}. Cover starts as soon as you pay, for the place you turn it on, so turn it on where you'll be in the water.`}
      primary={{ label: "Change place", onClick: () => setChoosing(true) }}
      secondary={{ label: "Choose another activity", href: href("05-2") }}
    >
      {choosing && (
        <PlacesSheet
          value={session.place}
          onClose={() => setChoosing(false)}
          onPick={(place) => {
            setSession({ place, coords: null, zone: "urban" })
            setOnboarding({ location: "manual" })
            setChoosing(false)
            router.push(href("05-2"))
          }}
        />
      )}
    </ExceptionScreen>
  )
}

export default function NotAvailableHere() {
  return (
    <React.Suspense>
      <NotAvailableHereInner />
    </React.Suspense>
  )
}
