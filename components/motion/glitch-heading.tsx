"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { usePageReady } from "@/components/motion/page-transition"

gsap.registerPlugin(ScrollTrigger)

const glitchCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%+!?/"

type GlitchHeadingProps = {
  id: string
  text: string
  className: string
}

export function GlitchHeading({ id, text, className }: GlitchHeadingProps) {
  const pageReady = usePageReady()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [frame, setFrame] = useState<string | null>(null)

  useEffect(() => {
    const heading = headingRef.current
    if (!pageReady || !heading) return

    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const characters = Array.from(text)
      let interval: number | undefined

      function reset() {
        window.clearInterval(interval)
        setFrame(null)
      }

      function play() {
        window.clearInterval(interval)
        const start = performance.now()

        function update() {
          const resolved = Math.floor((performance.now() - start) / 50)
          if (resolved >= characters.length) {
            reset()
            return
          }

          setFrame(characters.map((character, index) => {
            if (character === " " || index < resolved) return character
            return glitchCharacters[Math.floor(Math.random() * glitchCharacters.length)]
          }).join(""))
        }

        update()
        interval = window.setInterval(update, 35)
      }

      const trigger = ScrollTrigger.create({
        trigger: heading,
        start: "top 60%",
        end: "bottom top",
        onEnter: play,
        onEnterBack: play,
        onLeave: reset,
        onLeaveBack: reset,
      })

      return () => {
        trigger.kill()
        reset()
      }
    })

    return () => media.revert()
  }, [pageReady, text])

  const scrambledWords = frame?.split(" ")

  return (
    <h2 ref={headingRef} id={id} className={className} aria-label={text}>
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="relative inline-block">
            <span className={scrambledWords ? "opacity-0" : undefined}>{word}</span>
            {scrambledWords && (
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-x-clip text-left whitespace-nowrap select-none">
                {scrambledWords[index]}
              </span>
            )}
          </span>
        </Fragment>
      ))}
    </h2>
  )
}
