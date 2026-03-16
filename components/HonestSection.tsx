"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const FITS = [
  "Teams managing schemas with 10+ tables",
  "Projects that need SQL export or DBML handoff",
  "Engineers who collaborate on data models",
]

const NOT_FOR = [
  "A 3-table side project — a whiteboard is enough",
  "Read-only database viewing (use a SQL client)",
  "Visual query builders (that's a different tool)",
]

export function HonestSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef    = useRef<HTMLDivElement>(null)
  const rightRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo([leftRef.current, rightRef.current],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" } }
      )
      gsap.fromTo(".honest-row",
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", stagger: 0.07,
          scrollTrigger: { trigger: leftRef.current, start: "top 80%" } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 px-5">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5" style={{
            background: "rgba(124,58,237,0.07)",
            border: "1px solid rgba(124,58,237,0.18)",
          }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#7c3aed" }} />
            <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#7c3aed" }}>Honest take</span>
          </div>
          <h2 className="font-bold tracking-tight" style={{
            fontSize: "clamp(26px, 3.2vw, 42px)",
            letterSpacing: "-0.04em",
            color: "#1d1d1f",
          }}>
            Built for some things.{" "}
            <span className="gradient-text">Not everything.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">

          {/* Left — fit card */}
          <div
            ref={leftRef}
            className="rounded-[18px] flex flex-col"
            style={{
              opacity: 0,
              background: "#ffffff",
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
              padding: "28px 28px 28px 32px",
            }}
          >
            {/* Works great for */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{
                  background: "rgba(124,58,237,0.1)",
                }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5l2.5 2.5L8.5 2.5" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "#7c3aed" }}>Works great for</span>
              </div>

              <div className="flex flex-col gap-3.5">
                {FITS.map((item) => (
                  <div key={item} className="honest-row flex items-start gap-3" style={{ opacity: 0 }}>
                    <div className="rounded-full shrink-0 mt-[5px]" style={{
                      width: 18, height: 18,
                      background: "rgba(124,58,237,0.07)",
                      border: "1px solid rgba(124,58,237,0.18)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4l1.8 1.8L6.5 2" stroke="#7c3aed" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[13.5px] leading-[1.6]" style={{ color: "#3a3a3c" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "rgba(0,0,0,0.06)", margin: "4px 0 20px" }} />

            {/* Not for */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{
                  background: "rgba(0,0,0,0.04)",
                }}>
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                    <path d="M2 2l5 5M7 2L2 7" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "#9ca3af" }}>Not the right tool if</span>
              </div>

              <div className="flex flex-col gap-3.5">
                {NOT_FOR.map((item) => (
                  <div key={item} className="honest-row flex items-start gap-3" style={{ opacity: 0 }}>
                    <div className="rounded-full shrink-0 mt-[5px]" style={{
                      width: 18, height: 18,
                      background: "rgba(0,0,0,0.03)",
                      border: "1px solid rgba(0,0,0,0.09)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M2 2l4 4M6 2L2 6" stroke="#c0c0c8" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[13.5px] leading-[1.6]" style={{ color: "#9ca3af" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — builder quote */}
          <div
            ref={rightRef}
            className="rounded-[18px] relative overflow-hidden flex flex-col justify-between"
            style={{
              opacity: 0,
              background: "#0f0a1e",
              border: "1px solid rgba(124,58,237,0.18)",
              boxShadow: "0 2px 24px rgba(109,40,217,0.14)",
              padding: "32px 32px 28px",
              minHeight: 320,
            }}
          >
            {/* bg glow */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: "radial-gradient(ellipse 80% 55% at 50% 105%, rgba(109,40,217,0.38) 0%, transparent 68%)",
            }} />

            <div className="relative z-10">
              {/* Big typographic quote */}
              <div style={{
                fontSize: 96,
                lineHeight: 0.72,
                fontFamily: "Georgia, 'Times New Roman', serif",
                color: "#7c3aed",
                opacity: 0.22,
                marginBottom: 22,
                userSelect: "none",
              }}>
                &ldquo;
              </div>

              <p className="text-[14px] leading-[1.8] mb-3.5" style={{ color: "rgba(220,210,255,0.85)" }}>
                I kept jumping between dbdiagram.io for the canvas and a text editor for DBML.
                Neither stayed in sync. I wanted one tool where the diagram and the code were
                the same thing — not two separate representations.
              </p>
              <p className="text-[14px] leading-[1.8]" style={{ color: "rgba(220,210,255,0.85)" }}>
                It&apos;s designed for the moment you join a codebase and open the schema file in
                confusion, or when you&apos;re pitching a data model and need something that
                looks professional fast.
              </p>
            </div>

            {/* Authors */}
            <div className="relative z-10 mt-8 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] block mb-4" style={{ color: "rgba(167,139,250,0.35)" }}>From the builders</span>
              <div className="flex items-center gap-3 flex-wrap">
                {[
                  { initial: "A", name: "Aditya Prasad" },
                  { initial: "S", name: "Shreshth Verma" },
                ].map(({ initial, name }) => (
                  <div key={name} className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-[13px] font-bold" style={{
                      background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                      color: "white",
                      boxShadow: "0 0 0 2px rgba(124,58,237,0.25)",
                    }}>
                      {initial}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold leading-tight" style={{ color: "rgba(220,210,255,0.95)" }}>{name}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: "rgba(196,181,253,0.4)" }}>Builder of DBStencil</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
