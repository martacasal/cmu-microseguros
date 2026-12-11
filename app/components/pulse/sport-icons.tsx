import * as React from "react"
import { cn } from "cn"

/**
 * PULSE sport icons · 24px grid, 2px round stroke, currentColor.
 * Paths from Tabler Icons (MIT): run, ball-football, bike, trekking, walk, wheelchair, dots; surfing drawn to match.
 * Gear for wearables (clothes, trainers) is never a modality, so it has no icon here.
 */
const PATHS = {
  running: [
    "M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M4 17l5 1l.75 -1.5",
    "M15 21l0 -4l-4 -3l1 -6",
    "M7 12l0 -3l5 -1l3 3l3 1",
  ],
  football: [
    "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
    "M12 7l4.76 3.45l-1.76 5.55h-6l-1.76 -5.55z",
    "M12 7v-4m3 13l2.5 3m-.74 -8.55l3.74 -1.45m-11.44 7.05l-2.56 2.95m.74 -8.55l-3.74 -1.45",
  ],
  cycling: [
    "M5 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
    "M19 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
    "M12 19l0 -4l-3 -3l5 -4l2 3l3 0",
    "M17 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
  ],
  // a wave curling over, drawn to match (the Tabler wave-sine read as a graph, not the sea)
  surfing: ["M3 17c3 0 4 -2 4 -5a6 6 0 0 1 12 0", "M19 12c-2 -1 -4 0 -4 2.5", "M3 21c2 -1.5 4 -1.5 6 0s4 1.5 6 0s4 -1.5 6 0"],
  hiking: [
    "M12 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M7 21l2 -4",
    "M13 21v-4l-3 -3l1 -6l3 4l3 2",
    "M10 14l-1.827 -1.218a2 2 0 0 1 -.831 -2.15l.28 -1.117a2 2 0 0 1 1.939 -1.515h1.439l4 1l3 -2",
    "M17 12v9",
    "M16 20h2",
  ],
  walking: [
    "M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M7 21l3 -4",
    "M16 21l-2 -4l-3 -3l1 -6",
    "M6 12l2 -3l4 -1l3 3l3 1",
  ],
  handbike: [
    "M11 16m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
    "M19 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M19 17a3 3 0 0 0 -3 -3h-3.4",
    "M3 3h1a2 2 0 0 1 2 2v6",
    "M6 8h11",
    "M15 8v6",
  ],
  other: [
    "M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
  ],
} as const

export type SportName = keyof typeof PATHS
export const SPORT_NAMES = Object.keys(PATHS) as SportName[]

function SportIcon({ name, size = 24, className }: { name: SportName; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

/**
 * Gear icons for 10.5/10.6 (same 24px grid and 2px round stroke as the sport icons).
 * bike, gps-watch and wheelchair from Tabler Icons (MIT); surfboard drawn to match.
 */
const GEAR_PATHS = {
  bike: PATHS.cycling,
  surfboard: [
    "M18.5 3.5c2 2 .2 8.2 -4 12.4s-10.4 6 -12.4 4s-.2 -8.2 4 -12.4s10.4 -6 12.4 -4z",
    "M6.5 17.5l11 -11",
    "M5 15l-1.5 1.5",
  ],
  "gps-watch": [
    "M6 9a3 3 0 0 1 3 -3h6a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3v-6z",
    "M9 18v3h6v-3",
    "M9 6v-3h6v3",
    "M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
  ],
  wheelchair: [
    "M11 16m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
    "M19 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
    "M17 17a3 3 0 0 0 -3 -3h-3.4",
    "M3 3h1a2 2 0 0 1 2 2v6",
    "M6 8h11",
    "M15 8v6",
  ],
  other: PATHS.other,
} as const

export type GearName = keyof typeof GEAR_PATHS

function GearIcon({ name, size = 24, className }: { name: GearName; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      {GEAR_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export { SportIcon, GearIcon }
