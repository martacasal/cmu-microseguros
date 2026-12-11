"use client"

import * as React from "react"
import { setAccount } from "@/lib/session-store"

/**
 * Marks which way in the person took from 01.1: "I already have an account" (existing) or
 * "See how much it costs" (new). Only a new account goes through the location and notification
 * requests after paying. Renders nothing.
 */
export function AccountMode({ kind }: { kind: "existing" | "new" }) {
  React.useEffect(() => setAccount(kind), [kind])
  return null
}
