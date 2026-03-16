"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Typewriter } from "./Typewriter"
import { HeroPixels } from "./HeroPixels"

gsap.registerPlugin(ScrollTrigger)

function TableNode({ title, color, columns, style }: {
  title: string
  color: string
  columns: { name: string; type: string; pk?: boolean; fk?: boolean }[]
  style?: React.CSSProperties
}) {
  return (
    <div style={{
      position: "absolute",
      background: "rgba(15,10,30,0.96)",
      border: `1px solid ${color}35`,
      borderRadius: "10px",
      minWidth: "148px",
      boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px ${color}15`,
      ...style,
    }}>
      <div style={{
        padding: "8px 12px",
        borderBottom: `1px solid ${color}25`,
        background: `linear-gradient(90deg, ${color}22 0%, transparent 100%)`,
        borderRadius: "9px 9px 0 0",
        display: "flex", alignItems: "center", gap: "7px",
      }}>
        <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: color, boxShadow: `0 0 6px ${color}` }} />
        <span style={{ color: "#e8e0f8", fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.01em", fontFamily: "monospace" }}>{title}</span>
      </div>
      <div style={{ padding: "5px 0" }}>
        {columns.map((col) => (
          <div key={col.name} style={{ padding: "3px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
            <span style={{ fontSize: "9.5px", color: col.pk ? "#fbbf24" : col.fk ? "#a78bfa" : "#64748b", fontFamily: "monospace", display: "flex", alignItems: "center", gap: "5px" }}>
              {col.pk && <span style={{ fontSize: "7px" }}>🔑</span>}
              {col.name}
            </span>
            <span style={{ fontSize: "8.5px", color: "#3d3560", fontFamily: "monospace" }}>{col.type}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Connector({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const mx = (x1 + x2) / 2
  return (
    <path
      d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`}
      fill="none" stroke={color} strokeWidth="1.5"
      strokeOpacity="0.45" strokeDasharray="5 4"
    />
  )
}

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef      = useRef<HTMLParagraphElement>(null)
  const ctasRef     = useRef<HTMLDivElement>(null)
  const badgeRef    = useRef<HTMLDivElement>(null)
  const mockRef     = useRef<HTMLDivElement>(null)
  const statsRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 })
    tl.fromTo(badgeRef.current,    { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" })
      .fromTo(headlineRef.current, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.7,  ease: "power3.out" }, "-=0.2")
      .fromTo(subRef.current,      { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, "-=0.4")
      .fromTo(ctasRef.current,     { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out" }, "-=0.35")
      .fromTo(statsRef.current,    { opacity: 0 },        { opacity: 1,        duration: 0.45, ease: "power3.out" }, "-=0.28")
      .fromTo(mockRef.current,     { opacity: 0, y: 52, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }, "-=0.15")

    const scrollTl = gsap.timeline({
      scrollTrigger: { trigger: mockRef.current, start: "top 80%", end: "bottom 10%", scrub: 1.5 },
    })
    scrollTl.fromTo(mockRef.current, { y: 0 }, { y: -36, ease: "none" })

    return () => { scrollTl.kill(); ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <div style={{ padding: "20px 20px 0" }}>
      <section
        className="relative flex flex-col items-center text-center overflow-hidden"
        style={{
          padding: "80px 24px 0",
          borderRadius: "28px",
          border: "1px solid rgba(124,58,237,0.1)",
          background: "linear-gradient(180deg, #ffffff 0%, #faf8ff 50%, #f4f0ff 100%)",
          boxShadow: "0 0 0 1px rgba(255,255,255,0.8) inset, 0 24px 80px rgba(124,58,237,0.08), 0 4px 16px rgba(0,0,0,0.04)",
          minHeight: "92vh",
        }}
      >
        {/* Plus symbols — pushed to edges with radial fade mask */}
        <div className="absolute inset-0 pointer-events-none" style={{
          maskImage: "radial-gradient(ellipse 75% 70% at 50% 42%, transparent 38%, black 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 42%, transparent 38%, black 75%)",
        }}>
          <HeroPixels />
        </div>

        {/* Top aurora glow */}
        <div className="absolute pointer-events-none" style={{
          top: "-20%", left: "50%", transform: "translateX(-50%)",
          width: "900px", height: "500px",
          background: "radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, rgba(79,70,229,0.06) 45%, transparent 70%)",
          filter: "blur(60px)",
        }} />

        {/* Side glow accents */}
        <div className="absolute pointer-events-none" style={{
          top: "20%", left: "-5%", width: "300px", height: "400px",
          background: "radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)",
          filter: "blur(50px)",
        }} />
        <div className="absolute pointer-events-none" style={{
          top: "20%", right: "-5%", width: "300px", height: "400px",
          background: "radial-gradient(ellipse, rgba(79,70,229,0.07) 0%, transparent 70%)",
          filter: "blur(50px)",
        }} />

        {/* ── Content ── */}
        <div className="relative z-10 flex flex-col items-center max-w-[640px] mx-auto w-full">

          {/* Badge */}
          <div ref={badgeRef} className="mb-6" style={{ opacity: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-semibold" style={{
              background: "rgba(124,58,237,0.08)",
              border: "1px solid rgba(124,58,237,0.2)",
              color: "#6d28d9",
              letterSpacing: "0.02em",
              boxShadow: "0 2px 12px rgba(124,58,237,0.1)",
            }}>
              <span className="relative flex h-[6px] w-[6px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: "#7c3aed" }} />
                <span className="relative inline-flex rounded-full h-[6px] w-[6px]" style={{ background: "#7c3aed" }} />
              </span>
              Now in public beta
            </div>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="font-bold leading-[1.05] mb-5"
            style={{
              opacity: 0,
              fontSize: "clamp(32px, 4.2vw, 54px)",
              letterSpacing: "-0.04em",
              color: "#1d1d1f",
            }}
          >
            Design schemas{" "}
            <span className="block">
              <Typewriter
                words={["visually.", "collaboratively.", "instantly.", "for PostgreSQL.", "for your team."]}
                className="gradient-text"
              />
            </span>
          </h1>

          {/* Sub */}
          <p
            ref={subRef}
            className="max-w-[420px] mx-auto leading-[1.65] mb-8"
            style={{ opacity: 0, color: "#3a3a3c", fontWeight: 400, fontSize: "15px" }}
          >
            A visual canvas for database schemas — draw tables, connect relations, and export to SQL or DBML in seconds.
          </p>

          {/* CTAs */}
          <div ref={ctasRef} className="flex flex-col sm:flex-row items-center gap-3 mb-8" style={{ opacity: 0 }}>
            <a
              href="/app"
              className="group inline-flex items-center gap-2 px-7 py-3 rounded-[13px] text-[14px] font-semibold transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                color: "white",
                boxShadow: "0 4px 20px rgba(124,58,237,0.35), 0 1px 0 rgba(255,255,255,0.15) inset",
                letterSpacing: "-0.01em",
                textDecoration: "none",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.boxShadow = "0 8px 32px rgba(124,58,237,0.5), 0 1px 0 rgba(255,255,255,0.18) inset"
                el.style.transform = "translateY(-2px)"
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.boxShadow = "0 4px 20px rgba(124,58,237,0.35), 0 1px 0 rgba(255,255,255,0.15) inset"
                el.style.transform = "translateY(0)"
              }}
            >
              Start for free
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="transition-transform duration-200 group-hover:translate-x-0.5">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[13px] text-[14px] font-medium transition-all duration-200"
              style={{
                background: "rgba(124,58,237,0.05)",
                border: "1px solid rgba(124,58,237,0.15)",
                color: "#5b21b6",
                letterSpacing: "-0.01em",
                textDecoration: "none",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "rgba(124,58,237,0.1)"
                el.style.borderColor = "rgba(124,58,237,0.28)"
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "rgba(124,58,237,0.05)"
                el.style.borderColor = "rgba(124,58,237,0.15)"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
                <path d="M6 4.5l10 5.5-10 5.5V4.5z" />
              </svg>
              Watch demo
            </a>
          </div>

          {/* Trust indicators */}
          <div ref={statsRef} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" style={{ opacity: 0 }}>
            {[
              "Free to use",
              "No sign-up required",
              "Export to PostgreSQL · MySQL · SQLite",
            ].map((label, i) => (
              <span key={label} className="flex items-center gap-1.5 text-[12px]" style={{ color: "#86868b" }}>
                {i > 0 && <span className="hidden sm:inline" style={{ color: "rgba(0,0,0,0.12)", marginRight: "4px" }}>·</span>}
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="#7c3aed" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 8l4 4 8-8" />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* ── Product mock ── */}
        <div
          ref={mockRef}
          className="relative z-10 w-full mx-auto mt-12"
          style={{ maxWidth: "1100px", opacity: 0, transition: "transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.4s ease" }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = "scale(1)"
          }}
        >

          {/* Glow beneath mock */}
          <div className="absolute pointer-events-none" style={{
            bottom: "0", left: "10%", right: "10%", height: "120px",
            background: "radial-gradient(ellipse, rgba(124,58,237,0.2) 0%, transparent 70%)",
            filter: "blur(32px)",
            zIndex: -1,
          }} />

          {/* Frame */}
          <div
            className="relative rounded-[20px] overflow-hidden"
            style={{
              boxShadow: "0 0 0 1px rgba(0,0,0,0.1), 0 24px 80px rgba(0,0,0,0.18), 0 8px 32px rgba(124,58,237,0.1)",
              background: "#0c0916",
              aspectRatio: "16/9",
              transform: "perspective(1400px) rotateX(1.5deg)",
              transformOrigin: "bottom center",
            }}
          >
            {/* macOS chrome */}
            <div className="flex items-center gap-2 px-4 py-[10px]" style={{
              background: "rgba(255,255,255,0.025)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}>
              <div className="flex gap-1.5">
                <div className="w-[11px] h-[11px] rounded-full" style={{ background: "#ff5f57" }} />
                <div className="w-[11px] h-[11px] rounded-full" style={{ background: "#febc2e" }} />
                <div className="w-[11px] h-[11px] rounded-full" style={{ background: "#28c840" }} />
              </div>
              <div className="flex items-center gap-1.5 ml-4">
                {["Canvas","DBML","SQL"].map((t, i) => (
                  <div key={t} className="px-3 py-[3px] rounded-md text-[10px] font-medium" style={{
                    background: i === 0 ? "rgba(124,58,237,0.28)" : "transparent",
                    color: i === 0 ? "#c4b5fd" : "rgba(255,255,255,0.22)",
                    border: i === 0 ? "1px solid rgba(124,58,237,0.45)" : "1px solid transparent",
                  }}>{t}</div>
                ))}
              </div>
              <div className="ml-auto">
                <div className="px-3 py-[3px] rounded-md text-[9.5px] font-medium" style={{
                  background: "rgba(79,70,229,0.2)",
                  color: "rgba(167,139,250,0.8)",
                  border: "1px solid rgba(79,70,229,0.35)",
                }}>
                  Export SQL ↓
                </div>
              </div>
            </div>

            {/* Canvas body */}
            <div className="absolute inset-0" style={{ top: "37px" }}>
              {/* Dot grid */}
              <svg className="absolute inset-0 w-full h-full" aria-hidden style={{ opacity: 0.06 }}>
                <defs>
                  <pattern id="cdots" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.8" fill="rgba(167,139,250,1)" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#cdots)" />
              </svg>

              {/* Ambient glow */}
              <div className="absolute inset-0 pointer-events-none" style={{
                background: "radial-gradient(ellipse 65% 55% at 48% 45%, rgba(124,58,237,0.1) 0%, transparent 70%)",
              }} />

              {/* Connectors */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
                <Connector x1={240} y1={108} x2={395} y2={92}  color="#a78bfa" />
                <Connector x1={395} y1={158} x2={395} y2={210} color="#818cf8" />
                <Connector x1={558} y1={102} x2={395} y2={92}  color="#7c3aed" />
              </svg>

              {/* Tables */}
              <TableNode title="users" color="#7c3aed" style={{ top: "11%", left: "7%" }}
                columns={[
                  { name: "id",         type: "uuid",      pk: true },
                  { name: "email",      type: "text" },
                  { name: "name",       type: "text" },
                  { name: "created_at", type: "timestamp" },
                ]}
              />
              <TableNode title="posts" color="#818cf8" style={{ top: "7%", left: "38%" }}
                columns={[
                  { name: "id",      type: "uuid", pk: true },
                  { name: "user_id", type: "uuid", fk: true },
                  { name: "title",   type: "text" },
                  { name: "body",    type: "text" },
                ]}
              />
              <TableNode title="comments" color="#a78bfa" style={{ top: "50%", left: "38%" }}
                columns={[
                  { name: "id",      type: "uuid", pk: true },
                  { name: "post_id", type: "uuid", fk: true },
                  { name: "user_id", type: "uuid", fk: true },
                  { name: "body",    type: "text" },
                ]}
              />
              <TableNode title="tags" color="#06b6d4" style={{ top: "11%", left: "67%" }}
                columns={[
                  { name: "id",   type: "uuid", pk: true },
                  { name: "name", type: "text" },
                  { name: "slug", type: "text" },
                ]}
              />

              {/* Status bar */}
              <div className="absolute bottom-0 left-0 right-0 flex items-center px-4 py-1.5 gap-4" style={{
                background: "rgba(0,0,0,0.35)",
                borderTop: "1px solid rgba(255,255,255,0.04)",
              }}>
                <span style={{ fontSize: "9px", color: "rgba(167,139,250,0.45)", fontFamily: "monospace" }}>4 tables · 15 columns · 3 relations</span>
                <div className="ml-auto flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
                  <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.18)", fontFamily: "monospace" }}>Auto-saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
