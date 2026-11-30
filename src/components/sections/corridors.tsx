"use client"

import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"

import { CountUp } from "@/components/motion/count-up"
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal"
import { photos } from "@/content/media"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const
const CORRIDOR_MS = 6000
const CORRIDORS_VIDEO_SRC = "/videos/corridors-wind.mp4?v=3"
const CORRIDORS_POSTER_SRC = "/images/corridors-wind-poster.jpg"

interface Corridor {
  id: string
  name: string
  province: string
  type: string
  photo: string
  alt: string
  video?: string
  /** Resource potential in MW (shown as "N MW+"). */
  potentialMw: number
  grid: string
  pdp8Status: string
}

const corridors: Corridor[] = [
  {
    id: "mekong-intertidal",
    name: "Mekong Intertidal Arrays",
    province: "Bạc Liêu · Sóc Trăng · Cà Mau",
    type: "Over-water trestle & intertidal wind hubs",
    photo: photos.mekongIntertidal.src,
    alt: photos.mekongIntertidal.alt,
    video: CORRIDORS_VIDEO_SRC,
    potentialMw: 5400,
    grid: "220 kV coastal",
    pdp8Status: "Active intertidal concessions",
  },
  {
    id: "national-mandate",
    name: "National Wind Mandate",
    province: "Vietnam · PDP8 Sovereign Transition",
    type: "Utility-scale onshore & offshore buildout",
    photo: photos.vietnamFlagWind.src,
    alt: photos.vietnamFlagWind.alt,
    potentialMw: 26800,
    grid: "500 kV North–South",
    pdp8Status: "Net-Zero 2050 Flagship",
  },
  {
    id: "south-central",
    name: "South-Central Onshore",
    province: "Ninh Thuận · Bình Thuận · Khánh Hòa",
    type: "Inland plains & mountain-pass wind clusters",
    photo: photos.ninhthuanPaddies.src,
    alt: photos.ninhthuanPaddies.alt,
    potentialMw: 8500,
    grid: "500 / 220 kV",
    pdp8Status: "Priority renewable centre",
  },
  {
    id: "mangrove-belt",
    name: "Mangrove & Coastal Belt",
    province: "Trà Vinh · Bến Tre · Sóc Trăng",
    type: "Eco-integrated nearshore generation",
    photo: photos.mangroveNearshore.src,
    alt: photos.mangroveNearshore.alt,
    potentialMw: 4200,
    grid: "220 / 110 kV coastal",
    pdp8Status: "IFC & green debt aligned",
  },
  {
    id: "marine-causeways",
    name: "Nearshore Marine Causeways",
    province: "Bạc Liêu · Vĩnh Châu · Đông Hải",
    type: "Shallow-water turbines with jetty access",
    photo: photos.nearshoreJetty.src,
    alt: photos.nearshoreJetty.alt,
    potentialMw: 3800,
    grid: "220 kV nearshore",
    pdp8Status: "Operating & Phase-2 expansion",
  },
  {
    id: "highlands-dppa",
    name: "Highlands & DPPA Corridors",
    province: "Gia Lai · Đắk Lắk · Quảng Trị",
    type: "Elevated ridges & corporate off-take assets",
    photo: photos.sunsetGlowWind.src,
    alt: photos.sunsetGlowWind.alt,
    potentialMw: 4900,
    grid: "220 kV regional",
    pdp8Status: "Decree 80 Direct PPA ready",
  },
]

/**
 * Corridors: showcases Vietnam's 6 signature wind energy landscapes with an interactive
 * regional index, vivid Veo 3 drone video + photographic viewport, filmstrip selector, and live PDP8 metrics.
 */
export function CorridorsSection() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = corridors[index]!

  useEffect(() => {
    // Keep the video corridor playing continuously unless the user switches to a photo corridor.
    if (paused || active.video) return
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % corridors.length), CORRIDOR_MS)
    return () => window.clearTimeout(id)
  }, [index, paused, active.video])

  const step = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + corridors.length) % corridors.length)
  }

  return (
    <section
      id="corridors"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate section-screen overflow-hidden bg-green-deep py-14 text-white md:py-16 lg:py-[clamp(28px,5vh,56px)]"
    >
      {/* Full-bleed atmospheric video/photo backdrop */}
      <div className="absolute inset-0 -z-20">
        <video
          src={CORRIDORS_VIDEO_SRC}
          poster={CORRIDORS_POSTER_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="size-full origin-top-left scale-[1.09] object-cover opacity-30 blur-[2px]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,24,17,0.96)_0%,rgba(0,34,24,0.88)_48%,rgba(0,28,20,0.78)_100%),linear-gradient(0deg,rgba(0,24,17,0.92)_0%,transparent_45%)]"
      />

      <div className="relative z-10 wrap flex flex-col gap-[clamp(22px,4.2vh,44px)]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[640px]">
            <h2 className="font-heading text-[clamp(26px,min(2.8vw,4.6vh),40px)] leading-[1.1] font-bold tracking-[-0.02em]">
              <RevealLines
                lines={[
                  "Ground truth across",
                  <span key="1" className="inline-block pb-1 text-gold-pale">
                    Vietnam&apos;s key energy corridors.
                  </span>,
                ]}
              />
            </h2>
          </div>
        </div>

        {/* Main 2-column editorial layout */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Corridor index (01 – 06) */}
          <Stagger step={0.07} delay={0.15} className="lg:col-span-5">
            <div role="tablist" aria-label="Energy corridors">
              {corridors.map((c, i) => {
                const on = i === index
                return (
                  <StaggerItem key={c.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setIndex(i)}
                      onMouseEnter={() => setIndex(i)}
                      className="group relative block w-full cursor-pointer py-[clamp(9px,1.65vh,15px)] text-left"
                    >
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-px transition-colors duration-700",
                          on ? "bg-gold-pale/60" : "bg-white/10"
                        )}
                      />
                      <span className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "w-6 shrink-0 font-heading text-xs tabular-nums transition-colors duration-500",
                            on ? "text-gold-pale" : "text-white/35"
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-heading text-[clamp(19px,min(2.1vw,3.4vh),30px)] leading-[1.15] font-medium tracking-[-0.015em] transition-all duration-500",
                            on
                              ? "text-white"
                              : "text-white/40 group-hover:translate-x-1 group-hover:text-white/75"
                          )}
                        >
                          {c.name}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "grid pl-10 transition-all duration-500",
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <span className="overflow-hidden text-[12.5px] text-white/60">
                          <span className="block pt-1">{c.province}</span>
                        </span>
                      </span>
                    </button>
                  </StaggerItem>
                )
              })}
            </div>
          </Stagger>

          {/* Right: Crisp Video/Photographic Frame + Filmstrip + Live Corridor Metrics */}
          <div aria-live="polite" className="lg:col-span-7">
            <div className="overflow-hidden rounded-[4px] border border-white/12 bg-[#001911]/85 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              {/* Primary showcase viewport: plays Veo 3 video when active.video is set, otherwise high-res photograph */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-green-deep">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                    className="absolute inset-0"
                  >
                    {active.video ? (
                      <video
                        src={active.video}
                        poster={CORRIDORS_POSTER_SRC}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="size-full origin-top-left scale-[1.09] object-cover"
                      />
                    ) : (
                      <Image
                        src={active.photo}
                        alt={active.alt}
                        fill
                        sizes="(min-width: 1024px) 55vw, 95vw"
                        className="object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001911] via-transparent to-black/25" />
                  </motion.div>
                </AnimatePresence>

                {/* Top badge & slide counter */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-5 sm:top-5">
                  <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                    {active.province}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous corridor"
                      onClick={() => step(-1)}
                      className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/40 text-white transition hover:border-gold-pale hover:bg-gold-pale hover:text-green-deep"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next corridor"
                      onClick={() => step(1)}
                      className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/40 text-white transition hover:border-gold-pale hover:bg-gold-pale hover:text-green-deep"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom-left caption inside viewport */}
                <div className="absolute inset-x-4 bottom-3 flex items-end justify-between sm:inset-x-5">
                  <h3 className="font-heading text-[clamp(20px,2.4vh,26px)] leading-tight font-semibold text-white">
                    {active.name}
                  </h3>
                  <span className="font-heading text-sm text-white/75 tabular-nums">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(corridors.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* 6-photo thumbnail strip */}
              <div className="grid grid-cols-6 gap-1.5 border-y border-white/10 bg-[#00140e] p-2 sm:gap-2 sm:p-2.5">
                {corridors.map((c, i) => {
                  const on = i === index
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View ${c.name}`}
                      className={cn(
                        "group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-[2px] transition-all duration-300",
                        on
                          ? "ring-2 ring-gold-pale ring-offset-1 ring-offset-[#00140e]"
                          : "opacity-55 hover:opacity-90"
                      )}
                    >
                      <Image
                        src={c.photo}
                        alt={c.name}
                        fill
                        sizes="12vw"
                        className="object-cover"
                      />
                      {c.video && (
                        <span className="absolute inset-0 grid place-items-center bg-black/25">
                          <Play className="size-3.5 fill-gold-pale text-gold-pale drop-shadow" />
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Metrics footer inside showcase card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4, ease }}
                  className="grid grid-cols-3 divide-x divide-white/10 px-4 py-3.5 sm:px-6 sm:py-4"
                >
                  <div className="pr-3">
                    <div className="text-[11px] text-white/50">Resource potential</div>
                    <div className="mt-0.5 font-heading text-[clamp(20px,2.8vh,30px)] leading-none font-semibold tracking-[-0.03em] text-white tabular-nums">
                      <CountUp to={active.potentialMw} duration={1.1} />
                      <span className="ml-1 text-[0.45em] font-normal tracking-normal text-gold-pale">
                        MW+
                      </span>
                    </div>
                  </div>
                  <div className="px-3 sm:px-5">
                    <div className="text-[11px] text-white/50">Grid backbone</div>
                    <div className="mt-1 font-heading text-[clamp(15px,2vh,19px)] leading-snug text-white">
                      {active.grid}
                    </div>
                  </div>
                  <div className="pl-3 sm:pl-5">
                    <div className="text-[11px] text-white/50">PDP8 status</div>
                    <div className="mt-1 font-heading text-[clamp(15px,2vh,19px)] leading-snug text-gold-pale">
                      {active.pdp8Status}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
