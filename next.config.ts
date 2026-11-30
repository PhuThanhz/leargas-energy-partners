import type { NextConfig } from "next"

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
]

/** Spring Boot host that serves uploaded blog images under /uploads/. */
const apiUrl = new URL(
  process.env.NEXT_PUBLIC_API_URL || process.env.API_BASE_URL || "http://localhost:8080"
)
/** Public site origin; nginx routes its /uploads/ to Spring Boot (used by src/lib/api/blog.ts). */
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://leargasenergy.com")
const apiIsLocal = ["localhost", "127.0.0.1", "[::1]"].includes(apiUrl.hostname)

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      {
        protocol: apiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/uploads/**",
      },
      {
        protocol: siteUrl.protocol.replace(":", "") as "http" | "https",
        hostname: siteUrl.hostname,
        port: siteUrl.port,
        pathname: "/uploads/**",
      },
    ],
    // Local dev only: the backend runs on localhost, which Next blocks by default (SSRF guard).
    dangerouslyAllowLocalIP: apiIsLocal && process.env.NODE_ENV !== "production",
    // WebP only: AVIF encoding is too CPU-heavy for the 2GB VPS on a cache miss.
    formats: ["image/webp"],
    // No 3840 variant – nothing on the site needs a 4K render.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
