"use client"

import gsap from "gsap"
import { ArrowUpRight } from "lucide-react"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { TransitionLink } from "@/components/motion/page-transition"
import { portfolio } from "@/lib/portfolio"

import styles from "./site-header.module.css"

const navigation = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

const socialLinks = [
  { href: portfolio.socials.github, label: "GitHub" },
  { href: portfolio.socials.instagram, label: "Instagram" },
]

const nameWords = portfolio.name.split(" ")
const menuButtonClassName =
  "inline-flex h-11 w-20 cursor-pointer items-center justify-center border text-[0.8rem] leading-none font-[400] tracking-[0.04em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4"

export function SiteHeader() {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDialogElement>(null)
  const menuAnimation = useRef<gsap.core.Timeline | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const dismissMenu = useCallback(() => {
    const animation = menuAnimation.current
    menuAnimation.current = null
    animation?.revert()
    menuRef.current?.close()
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)")
    const closeOnDesktop = () => {
      if (desktop.matches) dismissMenu()
    }

    desktop.addEventListener("change", closeOnDesktop)
    window.addEventListener("hashchange", dismissMenu)
    window.addEventListener("popstate", dismissMenu, true)
    return () => {
      desktop.removeEventListener("change", closeOnDesktop)
      window.removeEventListener("hashchange", dismissMenu)
      window.removeEventListener("popstate", dismissMenu, true)
      dismissMenu()
    }
  }, [dismissMenu])

  useEffect(() => {
    dismissMenu()
  }, [dismissMenu, pathname])

  function openMenu(trigger: HTMLButtonElement) {
    const menu = menuRef.current
    if (!menu || menu.open) return

    trigger.focus({ preventScroll: true })
    menu.showModal()
    setMenuOpen(true)

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    menuAnimation.current = gsap.timeline({ onReverseComplete: dismissMenu })
      .fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.24, ease: "power1.out" }, 0)
      .fromTo(
        menu.querySelectorAll("[data-menu-content]"),
        { y: 12 },
        { y: 0, duration: 0.24, ease: "power2.out" },
        0,
      )
  }

  function closeMenu() {
    const animation = menuAnimation.current
    if (!animation?.progress() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dismissMenu()
      return
    }

    animation.timeScale(1.3).reverse()
  }

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 z-40 flex w-full items-center justify-between gap-4 px-5 pt-[max(1.5rem,env(safe-area-inset-top))] text-white mix-blend-difference md:px-10 md:pt-8">
        <TransitionLink
          href={pathname === "/" ? "#top" : "/"}
          aria-label={`${portfolio.name} home`}
          className="font-heading pointer-events-auto font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-4"
          data-intro-logo
        >
          <span aria-hidden="true" className="flex flex-col text-[2.375rem] leading-[0.76] tracking-[0.01em] md:text-[2.2rem] md:leading-[0.84] md:tracking-[0.035em]">
            <span>{nameWords.slice(0, -1).join(" ")}</span>
            <span className="self-end pl-4">{nameWords.at(-1)}</span>
          </span>
        </TransitionLink>

        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden items-center gap-[1.3rem] text-[0.95rem] font-[320] md:flex"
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

        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className={`${menuButtonClassName} pointer-events-auto border-current md:hidden`}
          data-intro-nav
          onClick={(event) => openMenu(event.currentTarget)}
        >
          Menu
        </button>
      </header>

      <dialog
        id="mobile-menu"
        ref={menuRef}
        aria-label="Mobile menu"
        className={`${styles.mobileMenu} fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-[#fcfdff] p-0 text-foreground backdrop:bg-transparent md:hidden`}
        onCancel={(event) => {
          event.preventDefault()
          closeMenu()
        }}
        onClose={(event) => setMenuOpen(event.currentTarget.open)}
        data-lenis-prevent
      >
        <div className="flex min-h-full flex-col px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            className={`${menuButtonClassName} mt-[0.4375rem] self-end border-foreground hover:bg-[#e8f3f9] active:bg-[#c9e4ef]`}
            onClick={closeMenu}
          >
            Close
          </button>

          <nav aria-label="Primary navigation" className="mt-[clamp(1.25rem,5svh,3.5rem)]" data-menu-content>
            <ol className="flex flex-col items-start">
              {navigation.map((item, index) => (
                <li key={item.href}>
                  <TransitionLink
                    href={pathname === "/" ? item.href : `/${item.href}`}
                    className="group grid min-h-16 grid-cols-[2.5rem_auto] items-center gap-2 px-1.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                    onClick={(event) => {
                      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
                      dismissMenu()
                    }}
                  >
                    <span aria-hidden="true" className="self-start pt-3 text-xs font-[420] text-[#426477] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[clamp(2rem,8.5vw,3.1rem)] leading-none font-[340] tracking-[-0.045em] underline-offset-4 group-hover:underline">
                      {item.label}
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-auto pt-12" data-menu-content>
            <nav aria-label="Social media" className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-[#aebdc8] pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 px-1.5 text-base font-[360] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#426477]" strokeWidth={1.5} />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </dialog>
    </>
  )
}
