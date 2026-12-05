"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { cn } from "cn"

const MESSAGE = "pulse:path"

/**
 * Facilitator shortcuts for usability tests: states the prototype can't reach by a real action
 * (no backend to fail, no other device), plus a reset between participants. Outside the screen,
 * so participants never see it.
 */
const SCENARIOS = [
  { group: "Exception states", items: [
    ["12-1", "Age not eligible"],
    ["12-2", "Outside Portugal"],
    ["12-3", "Activity not covered"],
    ["12-4", "Federation member"],
    ["12-5", "Declined due to conditions"],
    ["12-6", "Location off"],
    ["12-7", "Payment declined"],
    ["12-8", "Pricing error"],
    ["12-9", "Extension failed"],
    ["12-10", "Health condition"],
  ] },
  { group: "Other devices", items: [
    ["08-4", "Lock screen"],
    ["08-5", "Watch"],
  ] },
  { group: "Variations", items: [
    ["04-2", "Home · returning"],
    ["10-2", "Empty history"],
  ] },
] as const

/** Runs inside the iframe: tells the shell which screen is showing so its URL stays in sync. */
function EmbedBridge() {
  const pathname = usePathname()
  React.useEffect(() => {
    window.parent.postMessage({ type: MESSAGE, path: pathname }, window.location.origin)
  }, [pathname])
  return null
}

/** Phone size used for the prototype frame (Figma frames are 390×844). */
const PHONE = { w: 390, h: 844 }
/** Below this window width (a real phone), the app fills the screen: no frame, no controls. */
const NARROW = 600

type View = "phone" | "full"
const VIEW_KEY = "pulse:view"
const viewListeners = new Set<() => void>()
function readView(): View {
  try {
    return localStorage.getItem(VIEW_KEY) === "full" ? "full" : "phone"
  } catch {
    return "phone"
  }
}
function writeView(v: View) {
  try {
    localStorage.setItem(VIEW_KEY, v)
  } catch {
    // storage blocked: the choice lasts until reload
  }
  viewListeners.forEach((l) => l())
}
function useView(): View {
  return React.useSyncExternalStore(
    (l) => {
      viewListeners.add(l)
      return () => viewListeners.delete(l)
    },
    readView,
    () => "phone"
  )
}

/**
 * Shows the prototype on a computer as a phone with real proportions (390×844, scaled to fit),
 * or full width to see the responsive layout. A small control in the corner switches between the
 * two and holds the facilitator tools. On a real phone the app simply fills the screen.
 */
function ViewportShell() {
  const pathname = usePathname()
  const [src] = React.useState(pathname)
  const view = useView()
  const stageRef = React.useRef<HTMLDivElement>(null)
  const frameRef = React.useRef<HTMLIFrameElement>(null)
  const [stage, setStage] = React.useState({ w: 0, h: 0 })
  const [menu, setMenu] = React.useState(false)

  const go = (path: string) => {
    const w = frameRef.current?.contentWindow
    if (w) w.location.href = path
    setMenu(false)
  }
  const reset = () => {
    try {
      sessionStorage.removeItem("pulse:state")
      sessionStorage.removeItem("pulse:trail")
    } catch {
      // storage blocked: nothing saved to clear
    }
    go("/s/01-1")
  }

  React.useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const measure = () => setStage({ w: el.clientWidth, h: el.clientHeight })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.data?.type !== MESSAGE) return
      window.history.replaceState(null, "", e.data.path)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  const narrow = stage.w > 0 && stage.w < NARROW
  const phone = view === "phone" && !narrow
  const pad = 24
  const scale = stage.w ? Math.min(1, (stage.w - pad * 2) / PHONE.w, (stage.h - pad * 2) / PHONE.h) : 1
  const frameStyle: React.CSSProperties = phone
    ? {
        width: PHONE.w,
        height: PHONE.h,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        left: (stage.w - PHONE.w * scale) / 2,
        top: Math.max(pad, (stage.h - PHONE.h * scale) / 2),
      }
    : { width: "100%", height: "100%", left: 0, top: 0 }

  return (
    <div className="fixed inset-0 bg-sand-200">
      <div ref={stageRef} className="relative size-full overflow-hidden">
        {stage.w > 0 && (
          <iframe
            ref={frameRef}
            title="PULSE prototype"
            src={src}
            style={frameStyle}
            className={cn(
              "absolute border-0 bg-surface-page",
              phone && "rounded-[44px] shadow-[0_24px_60px_-20px_rgb(0_15_61/0.35)]"
            )}
          />
        )}
      </div>

      {!narrow && stage.w > 0 && (
        <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 opacity-70 transition-opacity focus-within:opacity-100 hover:opacity-100">
          {menu && (
            <div
              role="dialog"
              aria-label="Prototype tools"
              className="flex w-64 flex-col gap-2 rounded-2xl bg-indigo-950 p-3 text-[13px] text-white shadow-xl"
            >
              <p className="text-[11px] font-semibold tracking-[0.06em] text-white/60 uppercase">For the facilitator</p>
              <label className="flex flex-col gap-1">
                <span className="text-white/80">Jump to a scenario</span>
                <select
                  value=""
                  onChange={(e) => e.target.value && go(`/s/${e.target.value}`)}
                  className="h-9 rounded-lg bg-white/10 px-2 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-white/60 [&>*]:text-indigo-950"
                >
                  <option value="">Choose…</option>
                  {SCENARIOS.map((g) => (
                    <optgroup key={g.group} label={g.group}>
                      {g.items.map(([id, label]) => (
                        <option key={id} value={id}>
                          {id.replace("-", ".")} {label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <button type="button" onClick={reset} className="h-9 rounded-lg bg-white/10 px-3 text-left font-medium hover:bg-white/20">
                ↺ Reset test (new participant)
              </button>
              <a href="/screens" target="_blank" rel="noreferrer" className="flex h-9 items-center rounded-lg bg-white/10 px-3 font-medium hover:bg-white/20">
                All screens ↗
              </a>
            </div>
          )}
          <div className="flex items-center gap-1 rounded-full bg-indigo-950 p-1 text-[13px] font-medium text-white shadow-lg">
            <div role="radiogroup" aria-label="View" className="flex">
              {(["phone", "full"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={view === v}
                  onClick={() => writeView(v)}
                  className={cn(
                    "h-9 rounded-full px-3 transition-colors",
                    view === v ? "bg-white text-indigo-950" : "text-white/80 hover:bg-white/10"
                  )}
                >
                  {v === "phone" ? "Phone" : "Full width"}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Prototype tools"
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
              className="flex size-9 items-center justify-center rounded-full text-[18px] leading-none hover:bg-white/10"
            >
              ⋯
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export { EmbedBridge, ViewportShell }
