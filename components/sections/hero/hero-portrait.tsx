import Image from "next/image"
import portrait from "@/public/images/darkbg-profile-pic.png"
import { portfolio } from "@/lib/portfolio"

export function HeroPortrait() {
  return (
    <div
      className="hero-portrait relative z-10 row-start-1 w-[min(51vw,14rem)] justify-self-center md:w-[min(24vw,37svh,22rem)] motion-safe:md:col-start-1 motion-reduce:md:col-start-2"
      data-intro-portrait
    >
      <Image
        src={portrait}
        alt={`Portrait of ${portfolio.name}`}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 48rem) min(24vw, 37svh, 22rem), (prefers-reduced-motion: reduce) min(51vw, 25svh, 14rem), min(61vw, 35svh, 17rem)"
        className="block h-auto w-full bg-[#75736d]"
      />
    </div>
  )
}
