"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: "Finally a schema tool that doesn't feel like it was built in 2010. The DBML sync is the killer feature.",
    name: "Alex Chen",
    role: "Senior Engineer, Figma",
    initials: "AC",
    avatarColor: "#7c3aed",
  },
  {
    quote: "We switched from dbdiagram.io after five minutes. The canvas is just better — snappier, cleaner, more intuitive.",
    name: "Sara M.",
    role: "Tech Lead, Linear",
    initials: "SM",
    avatarColor: "#6d28d9",
  },
  {
    quote: "I share DBStencil diagrams in Notion docs instead of screenshots. The embedded view is a game-changer.",
    name: "Tom B.",
    role: "Backend Engineer, Vercel",
    initials: "TB",
    avatarColor: "#8b5cf6",
  },
]

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll(".testimonial-card")
      if (cards) {
        gsap.fromTo(cards, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.15,
          scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1d1d1f" }}>
            What developers say
          </h2>
          <p className="text-sm md:text-base" style={{ color: "#6e6e73" }}>
            From engineers who&apos;ve made the switch.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card rounded-2xl p-6 flex flex-col justify-between gap-5"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(124,58,237,0.1)",
                boxShadow: "0 2px 16px rgba(124,58,237,0.07)",
              }}
            >
              <p className="text-sm leading-relaxed italic" style={{ color: "#6e6e73" }}>
                &quot;{t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
                  style={{ background: t.avatarColor }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-xs font-semibold" style={{ color: "#1d1d1f" }}>{t.name}</div>
                  <div className="text-xs" style={{ color: "#6e6e73" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
