"use client"

import { motion } from "motion/react"
import type { CSSProperties } from "react"

const ease = [0.22, 1, 0.36, 1] as const

/** Seconds for the timeline to travel the full width; each milestone lights as it is reached. */
const TRAVEL = 2.0

/** Advisory process: four executive glass panels with a travelling gold progress bar. */
export function ExecutionSteps({
  title,
  steps,
}: {
  title: string
  steps: { title: string; detail: string }[]
}) {
  const executionSteps = steps.map((s, i) => ({ ...s, step: String(i + 1).padStart(2, "0") }))
  const at = (i: number) => (i / Math.max(executionSteps.length, 1)) * TRAVEL

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      <motion.h3
        variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, ease }}
        className="font-heading text-[clamp(24px,2.8vh+0.6vw,34px)] leading-tight font-bold tracking-[-0.02em] text-white"
      >
        {title}
      </motion.h3>

      <div className="relative mt-[clamp(18px,3.2vh,28px)] overflow-hidden rounded-[4px] border border-white/15 bg-[#00160e]/70 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
        {/* Top travelling gold progress line */}
        <div className="relative h-[2px] w-full bg-white/10">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-gold via-gold-pale to-gold"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
            transition={{ duration: TRAVEL, ease: "easeInOut", delay: 0.25 }}
          />
        </div>

        <ol
          className="grid divide-y divide-white/12 lg:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))] lg:divide-x lg:divide-y-0"
          style={{ "--steps": Math.max(executionSteps.length, 1) } as CSSProperties}
        >
          {executionSteps.map((item, i) => (
            <motion.li
              key={item.step}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7, ease, delay: 0.25 + at(i) * 0.6 }}
              className="group relative flex flex-col justify-between p-6 transition-colors duration-300 hover:bg-white/[0.05] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-[clamp(28px,3.6vh,38px)] leading-none font-bold tracking-[-0.03em] text-gold-pale tabular-nums transition-colors duration-300 group-hover:text-gold">
                  {item.step}
                </span>
                <span className="size-2 rounded-full bg-gold-pale/40 transition-all duration-300 group-hover:scale-125 group-hover:bg-gold" />
              </div>

              <div className="mt-5">
                <h4 className="font-heading text-[clamp(22px,2.3vw,28px)] leading-snug font-bold tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-gold-pale">
                  {item.title}
                </h4>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.div>
  )
}
