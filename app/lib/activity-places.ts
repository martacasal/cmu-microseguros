/**
 * Which activities make sense where. Each activity has the kinds of place it's done in; the place
 * the person is at (picked or located) sorts the lists so what fits comes first. Nothing is hidden:
 * GPS can be off by a few hundred metres and people turn cover on on their way. The one hard rule:
 * a water activity needs water nearby (sea, river or reservoir), otherwise it's "Not available here".
 */
import { PLACES } from "./places"
import type { ZoneId } from "./pricing"

export type PlaceKind = "beach" | "waterfront" | "park" | "urban" | "remote"

/** where an activity is done; "anywhere" fits every place */
type Setting = "water" | "sand" | "field" | "court" | "trail" | "golf" | "gym" | "street" | "snow" | "anywhere"

/** What each kind of place is good for. */
const FITS: Record<PlaceKind, Setting[]> = {
  beach: ["water", "sand", "field", "anywhere"],
  waterfront: ["water", "street", "anywhere"],
  park: ["field", "court", "trail", "gym", "anywhere"],
  urban: ["court", "gym", "street", "field", "anywhere"],
  remote: ["trail", "snow", "anywhere"],
}

/** By activity name (main tiles and the Other list), lower case. Unknown names fit anywhere. */
const SETTING: Record<string, Setting> = {
  walking: "anywhere",
  running: "anywhere",
  football: "field",
  cycling: "anywhere",
  hiking: "trail",
  "adapted canoeing": "water",
  basketball: "court",
  "beach volleyball": "sand",
  bodyboarding: "water",
  climbing: "trail",
  crossfit: "gym",
  golf: "golf",
  "gym and fitness": "gym",
  handbike: "street",
  kayaking: "water",
  "mountain biking": "trail",
  padel: "court",
  rugby: "field",
  skateboarding: "street",
  "skiing and snowboarding": "snow",
  "stand up paddle": "water",
  surfing: "water",
  swimming: "water",
  tennis: "court",
  "trail running": "trail",
  "yoga and pilates": "anywhere",
  kitesurfing: "water",
}

const settingOf = (activity: string) => SETTING[activity.trim().toLowerCase()] ?? "anywhere"

export type Place = { name: string; kind: PlaceKind; nearWater: boolean }

/** The place cover is priced for: a listed spot, or, for a located position, its pricing zone. */
export function placeOf(name: string, zone: ZoneId = "urban"): Place {
  const p = PLACES.find((x) => x.name === name)
  if (p) return { name: p.name, kind: p.kind, nearWater: p.nearWater }
  const kind: PlaceKind = zone === "park" ? "park" : zone === "remote" ? "remote" : "urban"
  // a located position we can't place: don't rule water out
  return { name, kind, nearWater: true }
}

/** "fits": done here; "unusual": possible but not typical (ask first); "unavailable": water far from water. */
export type Fit = "fits" | "unusual" | "unavailable"

export function fitAt(activity: string, place: Place): Fit {
  const s = settingOf(activity)
  if (s === "water" && !place.nearWater) return "unavailable"
  return FITS[place.kind].includes(s) ? "fits" : "unusual"
}

/** Activities that fit first, keeping each group's own order. */
export function byFit<T>(items: readonly T[], name: (t: T) => string, place: Place): T[] {
  const rank: Record<Fit, number> = { fits: 0, unusual: 1, unavailable: 2 }
  return [...items].sort((a, b) => rank[fitAt(name(a), place)] - rank[fitAt(name(b), place)])
}

/** "at the beach", "in the park", for sentences. */
export const KIND_PHRASE: Record<PlaceKind, string> = {
  beach: "at the beach",
  waterfront: "on the waterfront",
  park: "in a park",
  urban: "in the city",
  remote: "out in nature",
}
