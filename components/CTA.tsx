"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(innerRef.current, { opacity: 0, y: 30, scale: 0.98 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power2.out",
        scrollTrigger: { trigger: innerRef.current, start: "top 85%" },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div
          ref={innerRef}
          className="relative rounded-3xl overflow-hidden text-center p-14"
          style={{
            opacity: 0,
            background: "rgba(124,58,237,0.05)",
            border: "1px solid rgba(124,58,237,0.1)",
            boxShadow: "0 2px 16px rgba(124,58,237,0.07)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.07) 0%, transparent 60%)" }}
          />

          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#7c3aed" }}>
              Get started
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
              style={{ color: "#1d1d1f", letterSpacing: "-0.025em" }}
            >
              Build your schema
              <br />
              <span className="gradient-text">right now.</span>
            </h2>
            <p className="text-base mb-10 max-w-lg mx-auto" style={{ color: "#6e6e73" }}>
              No sign-up required to get started. Create schemas, explore the canvas, and export SQL — free.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/app"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                  color: "white",
                  boxShadow: "0 4px 16px rgba(124,58,237,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(124,58,237,0.35), inset 0 1px 0 rgba(255,255,255,0.12)"
                  ;(e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(124,58,237,0.25), inset 0 1px 0 rgba(255,255,255,0.1)"
                  ;(e.currentTarget as HTMLElement).style.transform = "translateY(0)"
                }}
              >
                Open DBStencil — it&apos;s free
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="/docs"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: "rgba(124,58,237,0.05)",
                  border: "1px solid rgba(124,58,237,0.15)",
                  color: "#6e6e73",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.3)"
                  ;(e.currentTarget as HTMLElement).style.color = "#7c3aed"
                  ;(e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.08)"
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.15)"
                  ;(e.currentTarget as HTMLElement).style.color = "#6e6e73"
                  ;(e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.05)"
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H2a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1V3a1 1 0 00-1-1z" />
                  <path d="M4 6h8M4 9h6" />
                </svg>
                Read the docs
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
