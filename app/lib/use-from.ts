import * as React from "react"

const noop = () => () => {}
const SCREEN_ID = /^\d{2}-\d{1,2}$/

/**
 * The screen a person came from, read from `?from=<id>` (e.g. `/s/03-3?from=10-4`).
 * Lets a screen that belongs to one flow (signup setup) return to another (Profile) when
 * opened from there. Only real screen ids are accepted; anything else returns null.
 */
export function useFrom(): string | null {
  return React.useSyncExternalStore(
    noop,
    () => {
      const v = new URLSearchParams(window.location.search).get("from")
      return v && SCREEN_ID.test(v) ? v : null
    },
    () => null
  )
}

/** Link to a screen, recording where it was opened from: hrefFrom("03-3", "10-4") → "/s/03-3?from=10-4" */
export const hrefFrom = (id: string, from: string) => `/s/${id}?from=${from}`
