"use client"

import {
  ImageReveal,
  LineDraw,
  Reveal,
  RevealLines,
  Stagger,
  StaggerItem,
} from "@/components/motion/reveal"
import type { SiteContent } from "@/content/site"
import { cn } from "@/lib/utils"

const ABOUT_VIDEO_SRC = "/videos/about-wind.mp4?v=3"
const ABOUT_POSTER_SRC = "/images/about-wind-poster.jpg"

/** Who we are: a tall cinematic turbine showcase beside the firm's thesis, headline numbers and pillars. */
export function FirmIdentity({ content }: { content: SiteContent["about"] }) {
  const { stats, pillars } = content
  // Four figures read better as a 2×2 grid than squeezed into one row.
  const statCols = stats.length === 4 ? 2 : Math.max(stats.length, 1)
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
            <div
              className="grid"
              style={{ gridTemplateColumns: `repeat(${statCols}, minmax(0, 1fr))` }}
            >
              {stats.map((s, i) => (
                <div
                  key={`${s.label}-${i}`}
                  className={cn(
                    "min-w-0 pr-3 sm:pr-5",
                    stats.length > statCols
                      ? "py-[clamp(14px,2.4vh,22px)]"
                      : "py-[clamp(18px,3.2vh,28px)]",
                    i % statCols > 0 && "border-l border-ink/10 pl-3 sm:pl-5",
                    i >= statCols && "border-t border-ink/10"
                  )}
                >
                  <div className="flex items-baseline gap-x-1.5 font-heading text-[clamp(22px,min(2.35vw,4.2vh),38px)] leading-none font-bold tracking-[-0.03em] text-green tabular-nums">
                    <span className="whitespace-nowrap">{s.value}</span>
                    <span className="text-[12px] font-semibold tracking-normal whitespace-nowrap text-gold-deep sm:text-[13px]">
                      {s.unit}
                    </span>
                  </div>
                  <div className="mt-2.5 text-[13px] leading-snug font-medium text-ink/75 sm:text-[13.5px]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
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
