"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    num: "01",
    title: "Define your tables",
    desc: "Add tables and columns using the canvas or by typing DBML. Set types, primary keys, and constraints — everything is in sync.",
    color: "#7c3aed",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 13v8M13 17h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Draw relationships",
    desc: "Drag from one column to another to create foreign key relations. One-to-many, many-to-one, or one-to-one — your choice.",
    color: "#8b5cf6",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="5" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="19" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 12h8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 9l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Export & migrate",
    desc: "Choose your database engine and generate production-ready CREATE TABLE statements. Copy, download, or push to your project.",
    color: "#6d28d9",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 4v12M8 12l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      })
      gsap.fromTo(stepsRef.current!.querySelectorAll(".step-item"), { opacity: 0, x: -20 }, {
        opacity: 1, x: 0, duration: 0.7, ease: "power2.out", stagger: 0.15,
        scrollTrigger: { trigger: stepsRef.current, start: "top 80%" },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="howitworks" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={headingRef} className="text-center mb-20" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#7c3aed" }}>
            How it works
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "#1d1d1f", letterSpacing: "-0.025em" }}>
            From idea to migration
            <br />
            <span className="gradient-text">in minutes.</span>
          </h2>
        </div>

        <div ref={stepsRef} className="relative">
          <div
            className="absolute hidden md:block"
            style={{
              left: "50%", top: "40px", bottom: "40px", width: "1px",
              background: "linear-gradient(to bottom, rgba(124,58,237,0.2), rgba(109,40,217,0.2), rgba(124,58,237,0.2))",
            }}
          />
          <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <div key={step.num} className="step-item relative" style={{ opacity: 0 }}>
                <div
                  className="rounded-2xl p-6 h-full transition-all duration-300"
                  style={{
                    background: "#ffffff",
                    border: `1px solid rgba(124,58,237,0.1)`,
                    boxShadow: "0 2px 16px rgba(124,58,237,0.07)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `rgba(124,58,237,0.08)`, color: step.color }}
                    >
                      {step.icon}
                    </div>
                    <span
                      className="text-3xl font-bold tabular-nums"
                      style={{ color: `rgba(124,58,237,0.15)`, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-semibold text-base mb-2" style={{ color: "#1d1d1f" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6e6e73" }}>{step.desc}</p>
                </div>

                {i < STEPS.length - 1 && (
                  <div
                    className="hidden md:flex absolute top-1/2 -right-5 -translate-y-1/2 z-10 items-center justify-center w-10 h-10"
                    style={{ color: "rgba(124,58,237,0.3)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 8h8M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
