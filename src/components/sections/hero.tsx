"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { useEffect, useRef } from "react"

import { arrowButton } from "@/components/shared/arrow-button"
import type { SiteContent } from "@/content/site"
import { cn } from "@/lib/utils"

const HERO_VIDEO_SRC = "/videos/hero-wind.mp4?v=3"
const HERO_POSTER_SRC = "/images/hero-wind-poster.jpg"
const ease = [0.22, 1, 0.36, 1] as const

export function Hero({ content }: { content: SiteContent["hero"] }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.defaultMuted = true
    v.muted = true
    void v.play().catch(() => {})
  }, [])

  return (
    <section
      aria-label="Energy opportunities across Vietnam"
      className="relative isolate -mt-[68px] flex min-h-[100dvh] flex-col overflow-hidden bg-green-deep text-white md:-mt-[76px]"
    >
      {/* Background scene: faststart cinematic Veo 3 video with exact frame-0 poster */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          poster={HERO_POSTER_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="size-full origin-top-left scale-[1.09] object-cover object-center"
        />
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
