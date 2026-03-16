"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const DBS = [
  { name: "PostgreSQL", color: "#336791", abbr: "PG" },
  { name: "MySQL",      color: "#4479A1", abbr: "MY" },
  { name: "SQLite",     color: "#0f80cc", abbr: "SL" },
  { name: "MariaDB",    color: "#C0765A", abbr: "MD" },
  { name: "MSSQL",      color: "#CC2927", abbr: "MS" },
  { name: "Oracle",     color: "#F80000", abbr: "OR" },
  { name: "CockroachDB",color: "#6933FF", abbr: "CR" },
  { name: "Snowflake",  color: "#29B5E8", abbr: "SF" },
]

export function DatabaseLogos() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current, { opacity: 0 }, {
        opacity: 1, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 88%" },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 px-6" style={{ opacity: 0 }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-medium uppercase tracking-widest mb-8" style={{ color: "#86868b" }}>
          Works with all major databases
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {DBS.map((db) => (
            <div
              key={db.name}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 cursor-default"
              style={{ background: "#ffffff", border: "1px solid rgba(124,58,237,0.1)", boxShadow: "0 1px 4px rgba(124,58,237,0.05)" }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = `${db.color}50`
                el.style.background = `${db.color}0a`
                el.style.boxShadow = `0 2px 12px ${db.color}18`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = "rgba(124,58,237,0.1)"
                el.style.background = "#ffffff"
                el.style.boxShadow = "0 1px 4px rgba(124,58,237,0.05)"
              }}
            >
              <div
                className="w-5 h-5 rounded flex items-center justify-center text-[8px] font-bold"
                style={{ background: db.color, color: "white" }}
              >
                {db.abbr}
              </div>
              <span className="text-xs font-medium" style={{ color: "#6e6e73" }}>{db.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
