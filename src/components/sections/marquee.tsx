/** Infinite ticker of capabilities across the investment lifecycle. */
export function Marquee({ items: capabilities }: { items: string[] }) {
  const row = (
    <ul className="flex shrink-0 items-center gap-12 pr-12" aria-hidden>
      {capabilities.map((word) => (
        <li key={word} className="flex items-center gap-12 whitespace-nowrap">
          <span className="font-heading text-[clamp(17px,1.7vw,22px)] leading-none font-semibold tracking-[0.02em] text-white/95">
            {word}
          </span>
          <span className="inline-block size-1.5 rounded-full bg-gold/80 select-none" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="overflow-hidden border-y border-gold/20 bg-green py-4 text-white md:py-5">
      <p className="sr-only">{capabilities.join(", ")}</p>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row}
        {row}
      </div>
    </div>
  )
}
