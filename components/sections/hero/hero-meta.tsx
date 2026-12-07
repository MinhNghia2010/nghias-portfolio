type HeroMetaProps = {
  localTime: string
}

const metaClassName =
  "absolute bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex items-center gap-[0.45rem] text-xs font-[320] tracking-[-0.015em] uppercase sm:text-sm"

export function AvailabilityStatus() {
  return (
    <span className="inline-flex items-center gap-[0.45rem]">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inset-0 animate-[status-pulse_2s_linear_infinite] rounded-full bg-[#34b85a]/70 will-change-transform motion-reduce:animate-none" />
        <span className="relative size-full rounded-full bg-[#34b85a]" />
      </span>
      <span>Open to work</span>
    </span>
  )
}

export function HeroMeta({ localTime }: HeroMetaProps) {
  return (
    <>
      <div
        className={`${metaClassName} left-4 md:left-10`}
        data-intro-meta
      >
        <span>Based in Hanoi</span>
        <span aria-hidden="true">•</span>
        <time>{localTime}</time>
      </div>

      <div
        className={`${metaClassName} right-4 md:right-10`}
        data-intro-meta
      >
        <AvailabilityStatus />
      </div>
    </>
  )
}
