import { ImageResponse } from "next/og"

/** Home Screen icon for iPhone ("Add to Home Screen"): PULSE blue with a white P. */
export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#002ec6",
          color: "white",
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: -6,
        }}
      >
        P
      </div>
    ),
    size
  )
}
