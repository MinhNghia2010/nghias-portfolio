import { portfolio } from "@/lib/portfolio"

const copiesPerGroup = 6

function MarqueeGroup({ role }: { role: string }) {
  return (
    <span className="flex shrink-0">
      {Array.from({ length: copiesPerGroup }, (_, index) => (
        <span key={index} className="min-w-[17vw] shrink-0 pr-[0.2em] whitespace-nowrap">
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
      className="font-heading -mx-6 grid gap-[0.14em] text-[clamp(3rem,16vw,15rem)] leading-[0.8] font-bold uppercase md:-mx-10 motion-reduce:mx-0"
    >
      {portfolio.roles.map((role, index) => (
        <span key={role} data-intro-row className="block min-w-0 overflow-x-clip even:text-right even:text-primary/65" aria-hidden="true">
          <span
            className={`flex w-max text-left will-change-transform motion-reduce:hidden ${
              index % 2 === 0
                ? "animate-[marquee-left_25s_linear_infinite]"
                : "animate-[marquee-right_28s_linear_infinite]"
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
