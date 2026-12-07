import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { portfolio } from "@/lib/portfolio"

const socialLinkClassName =
  "grid size-11 place-items-center rounded-full border border-white/20 text-white/75 transition-colors hover:border-white/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"

export function Footer() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-dvh scroll-mt-0 flex-col justify-between bg-[#101010] px-2.5 pt-[clamp(8rem,30.5svh,22rem)] pb-6 text-white before:pointer-events-none before:absolute before:inset-x-0 before:-top-0.5 before:h-0.5 before:bg-inherit md:min-h-svh md:bg-[#0d0d0d] md:px-10 md:pt-[24vh] md:before:hidden"
    >
      <div>
        <Reveal>
          <p className="max-w-3xl text-xs leading-normal font-light tracking-[0.16em] text-[#858585] uppercase md:leading-relaxed md:font-normal md:tracking-[0.12em] md:text-white/65">Have a project in mind, a collaboration to explore, or an opportunity to share? Let’s talk.</p>
          <a href={`mailto:${portfolio.email}`} className="group mt-5 inline-flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-8 md:mt-8 md:gap-8">
            <h2 id="contact-title" className="font-heading text-[clamp(4rem,17.5vw,8rem)] leading-[0.9] font-bold tracking-[0.005em] uppercase md:text-[clamp(4.5rem,16vw,20rem)]">Get in touch</h2>
            <ArrowUpRight aria-hidden="true" className="size-10 shrink-0 transition-transform duration-500 group-hover:-translate-y-3 group-hover:translate-x-3 motion-reduce:transform-none md:size-24" />
          </a>
        </Reveal>
        <div className="mt-7 flex flex-col items-start justify-between gap-8 border-t border-white/15 pt-6 md:mt-16 md:flex-row md:flex-wrap md:border-white/20 md:pt-8">
          <div className="flex min-w-0 max-w-full flex-col items-start gap-5 text-[clamp(1rem,4.7vw,1.25rem)] leading-tight font-light tracking-[-0.035em] md:gap-3 md:text-[clamp(1rem,2.5vw,2.5rem)] md:leading-normal">
            <a href={`mailto:${portfolio.email}`} className="[overflow-wrap:anywhere] underline-offset-8 hover:underline">{portfolio.email}</a>
            <a href={portfolio.phone.href} className="text-[#898989] underline-offset-8 hover:text-white hover:underline md:text-white">{portfolio.phone.label}</a>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="text-lg font-light text-white/65 md:text-2xl">{portfolio.location}</p>
            <nav aria-label="Social media" className="flex gap-2">
              <a
                href={portfolio.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={socialLinkClassName}
              >
                <svg aria-hidden="true" className="size-5" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
                </svg>
              </a>
              <a
                href={portfolio.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={socialLinkClassName}
              >
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </nav>
          </div>
        </div>
      </div>
      <div className="mt-16 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-6 border-t border-white/10 pt-6 text-xs tracking-wide text-[#858585] uppercase md:mt-32 md:flex md:flex-wrap md:justify-between md:gap-6 md:border-white/15 md:text-white/60">
        <p className="col-span-2">© {new Date().getFullYear()} {portfolio.name}</p>
        <a href="#top" className="whitespace-nowrap hover:text-white max-md:order-last">Back to top ↑</a>
        <p>Designed & developed with care</p>
      </div>
    </footer>
  )
}
