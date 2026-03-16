"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider() {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true })
    window.history.scrollRestoration = "manual"

    // Hard-lock scroll position to 0 before any layout/paint
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    // Prevent any scroll for the first 3 frames while GSAP + Lenis boot
    const preventScroll = (e: Event) => e.preventDefault()
    window.addEventListener("scroll", preventScroll, { passive: false })
    const unlock = requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          window.removeEventListener("scroll", preventScroll)
          document.documentElement.scrollTop = 0
          document.body.scrollTop = 0
        })
      )
    )

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenis.scrollTo(0, { immediate: true })

    const rafFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)
    lenis.on("scroll", ScrollTrigger.update)

    return () => {
      cancelAnimationFrame(unlock)
      window.removeEventListener("scroll", preventScroll)
      gsap.ticker.remove(rafFn)
      lenis.destroy()
    }
  }, [])

  return null
}
