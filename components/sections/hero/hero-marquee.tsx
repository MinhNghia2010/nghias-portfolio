import { portfolio } from "@/lib/portfolio"

const copiesPerGroup = 6

function MarqueeGroup({ role }: { role: string }) {
  return (
    <span className="flex shrink-0">
      {Array.from({ length: copiesPerGroup }, (_, index) => (
        <span
          key={index}
          className="min-w-[17vw] shrink-0 pr-[0.2em] whitespace-nowrap"
        >
          {role}
        </span>
      ))}
    </span>
  )
}

export function HeroMarquee() {
  return (
    <h1
      id="hero-title"
      aria-label={`${portfolio.name}. ${portfolio.roles.join(". ")}`}
      className="hero-marquee font-heading row-start-2 grid min-w-0 gap-[0.14em] text-[clamp(3rem,min(16vw,25svh),15rem)] leading-[0.8] font-bold uppercase md:col-start-1 md:row-start-1 motion-safe:md:gap-y-[0.24em] motion-reduce:md:text-[clamp(3rem,11vw,11rem)]"
    >
      {portfolio.roles.map((role, index) => (
        <span key={role} data-intro-row className="block min-w-0 overflow-x-clip even:text-right even:text-primary/65" aria-hidden="true">
          <span
            className={`flex w-max text-left will-change-transform motion-reduce:hidden ${
              index % 2 === 0
                ? "animate-[marquee-left_25s_linear_infinite] md:[animation-duration:33.33s]"
                : "animate-[marquee-right_28s_linear_infinite] md:[animation-duration:37.33s]"
            }`}
          >
            <MarqueeGroup role={role} />
            <MarqueeGroup role={role} />
          </span>
          <span className="hidden motion-reduce:block">{role}</span>
        </span>
      ))}
    </h1>
  )
}
