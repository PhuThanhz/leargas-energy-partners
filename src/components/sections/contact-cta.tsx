import { EnquiryButton } from "@/components/enquiry/enquiry-button"
import { Reveal, RevealLines } from "@/components/motion/reveal"
import type { SiteContent } from "@/content/site"

import { ExecutionSteps } from "./execution"
import { TurbineArt } from "./turbine-art"

const CONTACT_VIDEO_SRC = "/videos/contact-wind.mp4?v=3"
const CONTACT_POSTER_SRC = "/images/contact-wind-poster.jpg"

export function ContactCta({ content }: { content: SiteContent["contact"] }) {
  return (
    <section
      id="contact"
      className="relative isolate section-screen overflow-hidden bg-[radial-gradient(ellipse_at_bottom_left,#001a12_0%,#013525_50%,#001c14_100%)] py-14 text-white md:py-18 lg:py-[clamp(28px,5vh,56px)]"
    >
      <video
        src={CONTACT_VIDEO_SRC}
        poster={CONTACT_POSTER_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 -z-20 size-full origin-top-left scale-[1.09] object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,24,16,0.92),rgba(1,48,34,0.62)_50%,rgba(0,24,16,0.88)),linear-gradient(0deg,rgba(0,24,16,0.85),transparent_50%)]" />

      {/* Golden Aura Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-10 -bottom-20 size-[500px] rounded-full bg-[radial-gradient(circle,rgba(249,194,30,0.18)_0%,transparent_70%)]"
      />

      <div id="approach" className="relative z-10 wrap scroll-mt-[100px]">
        <ExecutionSteps title={content.stepsTitle} steps={content.steps} />
      </div>

      <div className="relative z-10 wrap mt-[clamp(28px,6vh,64px)]">
        <div className="grid items-end gap-8 border-t border-white/10 pt-[clamp(24px,5vh,48px)] lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-[820px] font-heading text-[clamp(30px,4vh+1.6vw,60px)] leading-[1.02] font-bold tracking-[-0.02em]">
              <RevealLines
                lines={[
                  content.title,
                  <span key="1" className="text-gold-pale">
                    {content.accent}
                  </span>,
                ]}
              />
            </h2>
            <Reveal
              viewport={{ once: true }}
              delay={0.2}
              className="mt-[clamp(16px,3vh,28px)] flex flex-wrap items-center gap-6"
            >
              <EnquiryButton variant="gold" size="lg">
                {content.buttonLabel}
              </EnquiryButton>
            </Reveal>
          </div>
          <Reveal viewport={{ once: true }} delay={0.3} y={0} className="hidden lg:block">
            <TurbineArt className="h-[clamp(160px,30vh,300px)] w-auto" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
