import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Photos in the Home "For you" stories (Unsplash, free licence)
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
}

export default nextConfig
