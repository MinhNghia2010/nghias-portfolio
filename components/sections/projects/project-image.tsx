"use client"

import Image, { type StaticImageData } from "next/image"
import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { usePageReady } from "@/components/motion/page-transition"

gsap.registerPlugin(ScrollTrigger)

export function ProjectImage({ src, alt }: { src: StaticImageData; alt: string }) {
  const pageReady = usePageReady()
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!pageReady) return
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(root.current, { clipPath: "inset(12% 5% 12% 5%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: 0.6 },
      })
    }, root)
    return () => media.revert()
  }, [src, pageReady])

  return <div ref={root} className="overflow-hidden bg-primary/5"><Image src={src} alt={alt} sizes="100vw" className="h-auto w-full" /></div>
}
