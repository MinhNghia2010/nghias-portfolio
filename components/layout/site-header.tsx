"use client"

import { usePathname } from "next/navigation"
import { TransitionLink } from "@/components/motion/page-transition"
import { portfolio } from "@/lib/portfolio"

const navigation = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="pointer-events-none fixed top-0 left-0 z-40 flex w-full items-center justify-between gap-4 px-6 pt-8 text-white mix-blend-difference md:px-10">
      <TransitionLink
        href={pathname === "/" ? "#top" : "/"}
        aria-label={`${portfolio.name} home`}
        className="font-heading pointer-events-auto text-[1.8rem] leading-[0.84] font-bold tracking-[0.035em] uppercase sm:text-[2.2rem]"
        data-intro-logo
      >
        {portfolio.name}
      </TransitionLink>

      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-3 text-sm font-[320] sm:gap-[1.3rem] sm:text-[0.95rem]"
      >
        {navigation.map((item) => (
          <TransitionLink
            key={item.href}
            href={pathname === "/" ? item.href : `/${item.href}`}
            className="relative leading-none after:absolute after:inset-x-0 after:-bottom-[0.35rem] after:h-px after:origin-right after:scale-x-0 after:bg-current after:content-[''] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100"
            data-intro-nav
          >
            {item.label}
          </TransitionLink>
        ))}
      </nav>
    </header>
  )
}
