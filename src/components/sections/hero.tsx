"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { arrowButton } from "@/components/shared/arrow-button"
import type { SiteContent } from "@/content/site"
import { cn } from "@/lib/utils"

/** Background scenes, one per sector: each plays once, then cross-fades into the next. */
const HERO_SCENES = [
  { src: "/videos/hero-wind.mp4?v=3", poster: "/images/hero-wind-poster.jpg" },
  { src: "/videos/hero-solar.mp4?v=1", poster: "/images/hero-solar-poster.jpg" },
  { src: "/videos/hero-storage.mp4?v=1", poster: "/images/hero-storage-poster.jpg" },
]
/** Seconds of overlap while one scene fades into the next. */
const CROSSFADE_S = 1.4
const ease = [0.22, 1, 0.36, 1] as const

export function Hero({ content }: { content: SiteContent["hero"] }) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [active, setActive] = useState(0)
  const single = HERO_SCENES.length < 2

  // Start the active scene from its first frame whenever it changes.
  useEffect(() => {
    const v = videoRefs.current[active]
    if (!v) return
    v.defaultMuted = true
    v.muted = true
    v.currentTime = 0
    void v.play().catch(() => {})
  }, [active])

  // Hand over to the next scene shortly before the active one ends, so the two overlap.
  const onTimeUpdate = (i: number) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (single || i !== active) return
    const v = e.currentTarget
    if (v.duration && v.duration - v.currentTime <= CROSSFADE_S) {
      setActive((a) => (a + 1) % HERO_SCENES.length)
    }
  }

  return (
    <section
      aria-label="Energy opportunities across Vietnam"
      className="relative isolate -mt-[68px] flex min-h-[100dvh] flex-col overflow-hidden bg-green-deep text-white md:-mt-[76px]"
    >
      {/* Background scenes: faststart cinematic Veo 3 videos with exact frame-0 posters */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {HERO_SCENES.map((scene, i) => (
          <video
            key={scene.src}
            ref={(el) => {
              videoRefs.current[i] = el
            }}
            src={scene.src}
            poster={scene.poster}
            autoPlay={i === 0}
            loop={single}
            muted
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            onTimeUpdate={onTimeUpdate(i)}
            aria-hidden={i !== active}
            style={{ transitionDuration: `${CROSSFADE_S}s` }}
            className={cn(
              "absolute inset-0 size-full origin-top-left scale-[1.09] object-cover object-center transition-opacity ease-in-out",
              i === active ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,43,30,.88),rgba(1,66,46,.45)_58%,rgba(1,66,46,.12)),linear-gradient(0deg,rgba(0,43,30,.85),transparent_45%)]"
      />

      <div className="wrap flex flex-1 flex-col justify-center pt-[110px] pb-[clamp(36px,6vh,64px)] md:pt-[130px]">
        {/* Hero Title & Action Bar */}
        <div className="my-auto py-6">
          <h1 className="font-heading text-[clamp(36px,min(6vw,9.8vh),96px)] leading-[1.06] font-semibold tracking-[-0.035em]">
            <span className="sr-only">
              {[content.line1, content.line2, content.accent].filter(Boolean).join(" ")}
            </span>
            <span aria-hidden className="block">
              <BlurWords
                className="block"
                wordClassName="bg-gradient-to-b from-white/90 via-white/65 to-white/30 bg-clip-text text-transparent"
                words={content.line1}
                delay={0.2}
              />
              <BlurWords
                className="block"
                wordClassName="bg-gradient-to-b from-white/90 via-white/65 to-white/30 bg-clip-text text-transparent"
                words={content.line2}
                delay={0.45}
              />
              <BlurWords
                className="block"
                wordClassName="bg-gradient-to-b from-gold-pale/95 via-gold-pale/70 to-gold-pale/30 bg-clip-text text-transparent"
                words={content.accent}
                delay={0.7}
              />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.3 }}
            className="mt-[clamp(28px,5.5vh,52px)] flex flex-col gap-6 border-t border-white/15 pt-[clamp(20px,3.5vh,32px)] md:flex-row md:items-center md:justify-between"
          >
            <p className="max-w-[500px] text-[16px] leading-[1.65] font-medium text-white/85 md:text-[17px]">
              {content.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link href="/#services" className={arrowButton({ variant: "gold", size: "lg" })}>
                <span>{content.primaryCta}</span>
              </Link>
              <Link href="/#contact" className={arrowButton({ variant: "light", size: "lg" })}>
                <span>{content.secondaryCta}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/** Words that rise out of a soft blur one after another with a translucent gradient fade. */
function BlurWords({
  words,
  className,
  wordClassName,
  delay = 0,
}: {
  words: string
  className?: string
  wordClassName?: string
  delay?: number
}) {
  return (
    <span className={className}>
      {words.split(" ").map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className={cn("inline-block pb-[0.08em]", wordClassName)}
          initial={{ opacity: 0, y: "0.35em", filter: "blur(14px)" }}
          animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease, delay: delay + i * 0.09 }}
        >
          {word}
          {i < words.split(" ").length - 1 ? "\u00a0" : ""}
        </motion.span>
      ))}
    </span>
  )
}
