"use client"

import type { RiskLevel } from "@/lib/price"

/** True once "Other" has a name and a risk level (medium for anything we don't list, 05.2). */
export const otherReady = (name: string, risk: RiskLevel | null) => name.trim().length >= 2 && risk != null
