import type { RefObject } from "react"
import { AvailabilityStatus } from "@/components/sections/hero/hero-meta"

type HeroLoaderProps = {
  loaderRef: RefObject<HTMLDivElement | null>
  counterRef: RefObject<HTMLParagraphElement | null>
}

export function HeroLoader({
  loaderRef,
  counterRef,
}: HeroLoaderProps) {
  return (
    <div
      ref={loaderRef}
      className="invisible fixed inset-0 z-[100] flex items-end bg-[#090909] text-white will-change-transform"
      aria-hidden="true"
    >
      <div className="font-heading px-[2.4rem] pb-8 text-[clamp(2.8rem,4vw,5rem)] leading-[0.86] font-bold tracking-[0.005em] uppercase">
        <p className="m-0">This screen is just for aesthetics.</p>
        <p ref={counterRef} className="mt-[1.7rem] mb-0 text-[1.25em]">
          0%
        </p>
      </div>
      <div className="absolute right-6 bottom-4 text-xs font-[320] tracking-[-0.015em] uppercase sm:text-sm md:right-10">
        <AvailabilityStatus />
      </div>
    </div>
  )
}
