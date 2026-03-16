"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const BUILDERS = [
  { name: "Aditya Prasad",   initial: "A" },
  { name: "Shreshth Verma",  initial: "S" },
]

export function FromTheBuilder() {
  const sectionRef = useRef<HTMLElement>(null)
  const quoteRef   = useRef<HTMLDivElement>(null)
  const cardsRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(quoteRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: quoteRef.current, start: "top 82%" },
        }
      )
      gsap.fromTo(cardsRef.current!.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.15,
          scrollTrigger: { trigger: cardsRef.current, start: "top 85%" },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Label */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-10 text-center" style={{ color: "#7c3aed" }}>
          From the builders
        </p>

        {/* Quote card */}
        <div
          ref={quoteRef}
          style={{ opacity: 0 }}
        >
          {/* Opening quote mark */}
          <div style={{
            fontSize: "72px",
            lineHeight: 1,
            marginBottom: "-12px",
            color: "rgba(124,58,237,0.2)",
            fontFamily: "Georgia, serif",
            userSelect: "none",
          }}>
            &ldquo;
          </div>

          <blockquote style={{
            fontSize: "clamp(17px, 2.2vw, 21px)",
            fontWeight: 400,
            color: "#1d1d1f",
            lineHeight: 1.75,
            letterSpacing: "-0.01em",
            marginBottom: "20px",
          }}>
            I kept jumping between dbdiagram.io for the canvas and a text editor
            for DBML. Neither stayed in sync. I wanted one tool where the diagram
            and the code were the same thing — not two separate representations.
          </blockquote>

          <p style={{
            fontSize: "14px",
            color: "#6e6e73",
            lineHeight: 1.65,
            marginBottom: "36px",
            maxWidth: "560px",
          }}>
            It&apos;s designed for the moment you join a codebase and open the
            schema file in confusion, or when you&apos;re pitching a data model
            and need something that looks professional fast.
          </p>
        </div>

        {/* Builder cards */}
        <div ref={cardsRef} style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {BUILDERS.map(({ name, initial }) => (
            <div
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 16px 10px 10px",
                borderRadius: "14px",
                background: "#ffffff",
                border: "1px solid rgba(124,58,237,0.1)",
                boxShadow: "0 2px 12px rgba(124,58,237,0.06)",
              }}
            >
              {/* Avatar */}
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                fontWeight: 700,
                color: "white",
                flexShrink: 0,
              }}>
                {initial}
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "#1d1d1f", lineHeight: 1.2 }}>
                  {name}
                </p>
                <p style={{ fontSize: "11px", color: "#86868b", marginTop: "2px" }}>
                  Builder of DBStencil
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
