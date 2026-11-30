"use client"

import { CountUp } from "@/components/motion/count-up"
import {
  ImageReveal,
  LineDraw,
  Reveal,
  RevealLines,
  Stagger,
  StaggerItem,
} from "@/components/motion/reveal"
import type { SiteContent } from "@/content/site"

const ABOUT_VIDEO_SRC = "/videos/about-wind.mp4?v=3"
const ABOUT_POSTER_SRC = "/images/about-wind-poster.jpg"

/**
 * A headline figure such as "13.3–25.1" or "10–15%" whose numbers count up from zero. The final
 * text is laid out invisibly underneath so the counting digits never shift the layout.
 */
function AnimatedFigure({ value }: { value: string }) {
  const parts = value.split(/(\d+(?:\.\d+)?)/).filter(Boolean)
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="sr-only">{value}</span>
      <span aria-hidden className="invisible">
        {value}
      </span>
      <span aria-hidden className="absolute inset-0">
        {parts.map((p, i) =>
          /^\d/.test(p) ? (
            <CountUp
              key={i}
              to={parseFloat(p)}
              decimals={p.split(".")[1]?.length ?? 0}
              duration={1.8}
            />
          ) : (
            <span key={i}>{p}</span>
          )
        )}
      </span>
    </span>
  )
}

/** Who we are: a tall cinematic turbine showcase beside the firm's thesis, headline numbers and pillars. */
export function FirmIdentity({ content }: { content: SiteContent["about"] }) {
  const { stats, pillars } = content
  // More than three figures wrap into rows (4 → 2×2, 6 → 3×2) instead of squeezing into one.
  const statCols = stats.length <= 3 ? Math.max(stats.length, 1) : stats.length % 3 === 0 ? 3 : 2
  // Phones never get more than two columns.
  const mobileStatCols = Math.min(statCols, 2)
  return (
    <section
      id="about"
      className="relative section-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#faf7f0_0%,#f5efe2_100%)] py-12 text-ink md:py-16 lg:py-[clamp(28px,5vh,56px)]"
    >
      <div className="relative z-10 wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Portrait: cinematic Veo 3 wind turbine video */}
        <ImageReveal className="relative my-auto h-[400px] overflow-hidden rounded-[4px] bg-green-deep shadow-[0_20px_50px_rgba(0,43,30,0.14)] lg:col-span-5 lg:h-[clamp(420px,60vh,540px)]">
          <video
            src={ABOUT_VIDEO_SRC}
            poster={ABOUT_POSTER_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="size-full object-cover object-center contrast-[1.06] saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-deep/65 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 font-heading text-sm text-white/95">
            {content.caption}
          </p>
        </ImageReveal>

        <div className="flex flex-col justify-center lg:col-span-7">
          <h2 className="font-heading text-[clamp(30px,min(3.6vw,6vh),56px)] leading-[1.05] font-bold tracking-[-0.025em]">
            <RevealLines
              lines={[
                content.title,
                <span key="1" className="inline-block pb-1 text-gold-deep">
                  {content.accent}
                </span>,
              ]}
            />
          </h2>

          {/* Headline numbers */}
          <div className="mt-[clamp(24px,5vh,52px)]">
            <LineDraw className="bg-ink/15" />
            {/* Open grid: whitespace separates the figures, no cell dividers. */}
            <Stagger
              step={0.1}
              delay={0.15}
              className="grid grid-cols-[repeat(var(--stat-cols),minmax(0,1fr))] gap-x-6 gap-y-[clamp(18px,3vh,28px)] py-[clamp(20px,3.6vh,32px)] sm:grid-cols-[repeat(var(--stat-cols-sm),minmax(0,1fr))] sm:gap-x-10"
              style={
                {
                  "--stat-cols": mobileStatCols,
                  "--stat-cols-sm": statCols,
                } as React.CSSProperties
              }
            >
              {stats.map((s, i) => (
                <StaggerItem key={`${s.label}-${i}`} className="min-w-0">
                  <div className="flex items-baseline gap-x-1.5 font-heading text-[clamp(22px,min(2.35vw,4.2vh),38px)] leading-none font-bold tracking-[-0.03em] text-green tabular-nums">
                    <AnimatedFigure value={s.value} />
                    <span className="text-[12px] font-semibold tracking-normal whitespace-nowrap text-gold-deep sm:text-[13px]">
                      {s.unit}
                    </span>
                  </div>
                  <div className="mt-2.5 text-[13px] leading-snug font-medium text-ink/75 sm:text-[13.5px]">
                    {s.label}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <LineDraw className="bg-ink/15" delay={0.2} />
          </div>

          {/* Pillars: open editorial layout with warm gold-to-emerald vertical rule */}
          <Stagger
            className="mt-[clamp(24px,4.5vh,44px)] grid gap-8 sm:grid-cols-2 sm:gap-10"
            delay={0.3}
          >
            {pillars.map((p, i) => (
              <StaggerItem
                key={`${p.code}-${i}`}
                className="group relative pl-5 before:absolute before:inset-y-1 before:left-0 before:w-[2px] before:rounded-full before:bg-gradient-to-b before:from-gold-deep before:via-gold-deep/60 before:to-transparent before:transition-all before:duration-500 hover:before:from-green hover:before:via-gold-deep"
              >
                <h3 className="font-heading text-[clamp(20px,2.2vh,24px)] leading-snug font-semibold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-green">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.75] text-ink/70">{p.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
