import type { MetadataRoute } from "next"

/** Lets the prototype be added to a phone's Home Screen and open full screen, like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PULSE",
    short_name: "PULSE",
    description: "Accident cover only while you train.",
    start_url: "/s/01-1",
    display: "standalone",
    background_color: "#f0eee9",
    theme_color: "#f0eee9",
    icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }],
  }
}
