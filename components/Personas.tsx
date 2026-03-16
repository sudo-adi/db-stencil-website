"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const ICO_PTS: [number,number][] = [[12,3],[19.79,7.5],[19.79,16.5],[12,21],[4.21,16.5],[4.21,7.5]]
const ICO_OPA = [0.85,0.55,0.3,0.45,0.7,1.0]
const DI: [number,number][] = [[12,7],[16.76,10.46],[14.94,16.05],[9.06,16.05],[7.24,10.46]]
const DO_: [number,number][] = [[17.59,4.31],[21.03,14.94],[12,21.5],[2.97,14.94],[6.41,4.31]]
const DF = [0.7,0.45,0.35,0.6,0.9]
const pt = ([x,y]: [number,number]) => `${x},${y}`

const PERSONAS = [
  {
    key: "new-joiner",
    shape: "icosahedron" as const,
    title: "The New Joiner",
    description: "Joining a team with a 50-table legacy database? Get a full picture of the schema before your first standup.",
    color: "#7c3aed",
    bg: "#f4f1ff",
    border: "rgba(124,58,237,0.13)",
    stripe: "linear-gradient(180deg, #7c3aed, #4f46e5)",
  },
  {
    key: "architect",
    shape: "cube" as const,
    title: "The Architect",
    description: "Design new schemas from scratch, define normalization rules, and share a living diagram with your team.",
    color: "#0ea5e9",
    bg: "#eef9ff",
    border: "rgba(14,165,233,0.13)",
    stripe: "linear-gradient(180deg, #0ea5e9, #0284c7)",
  },
  {
    key: "analyst",
    shape: "octahedron" as const,
    title: "The Data Analyst",
    description: "Understand foreign key chains and table relationships without asking a developer every time.",
    color: "#f97316",
    bg: "#fff7ed",
    border: "rgba(249,115,22,0.13)",
    stripe: "linear-gradient(180deg, #f97316, #ea580c)",
  },
  {
    key: "dba",
    shape: "dodecahedron" as const,
    title: "The DBA",
    description: "Audit indexes, spot missing constraints, and keep your schema documentation up to date automatically.",
    color: "#ec4899",
    bg: "#fff0f9",
    border: "rgba(236,72,153,0.13)",
    stripe: "linear-gradient(180deg, #ec4899, #db2777)",
  },
]

const CLUSTER = [
  { size: 200, bottom: -70, right: -70, rotate: 20,  opacity: 0.55 },
  { size: 145, bottom: 35,  right: -35, rotate: -14, opacity: 0.38 },
  { size: 100, bottom: -22, right: 115, rotate: 38,  opacity: 0.24 },
]

function ShapeSvg({ shape, color, size }: { shape: string; color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {shape === "cube" && <>
        <path d="M12 3L21 7.5L12 12L3 7.5Z" fill={color} />
        <path d="M3 7.5L3 16.5L12 21L12 12Z" fill={color} fillOpacity="0.7" />
        <path d="M21 7.5L21 16.5L12 21L12 12Z" fill={color} fillOpacity="0.42" />
      </>}
      {shape === "octahedron" && <>
        <path d="M12 2.5L4.5 11L12 14.5Z" fill={color} />
        <path d="M12 2.5L19.5 11L12 14.5Z" fill={color} fillOpacity="0.52" />
        <path d="M4.5 11L12 21.5L12 14.5Z" fill={color} fillOpacity="0.78" />
        <path d="M19.5 11L12 21.5L12 14.5Z" fill={color} fillOpacity="0.32" />
      </>}
      {shape === "icosahedron" && ICO_PTS.map((p, i) => {
        const n = ICO_PTS[(i+1)%6]
        return <path key={i} d={`M12,12 L${pt(p)} L${pt(n)} Z`} fill={color} fillOpacity={ICO_OPA[i]} />
      })}
      {shape === "dodecahedron" && <>
        {DI.map((ip, i) => {
          const nip=DI[(i+1)%5], op=DO_[i], nop=DO_[(i+1)%5]
          return <path key={i} d={`M${pt(ip)} L${pt(op)} L${pt(nop)} L${pt(nip)} Z`} fill={color} fillOpacity={DF[i]} />
        })}
        <path d={`M${DI.map(pt).join(" L")} Z`} fill={color} />
      </>}
    </svg>
  )
}

function PersonaShapes({ shape, color, cardBg }: { shape: string; color: string; cardBg: string }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ borderRadius: "inherit" }}>
      {CLUSTER.map((s, i) => (
        <div
          key={i}
          className={`absolute persona-shape persona-shape-${i}`}
          style={{
            bottom: s.bottom,
            right: s.right,
            opacity: s.opacity,
            transform: `rotate(${s.rotate}deg)`,
            transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
            willChange: "transform",
          }}
        >
          <ShapeSvg shape={shape} color={color} size={s.size} />
        </div>
      ))}
      <div className="absolute inset-0" style={{
        background: `radial-gradient(ellipse 75% 75% at 100% 100%, transparent 0%, ${cardBg} 68%)`,
      }} />
    </div>
  )
}

export function Personas() {
  const sectionRef = useRef<HTMLElement>(null)
  const headRef    = useRef<HTMLDivElement>(null)
  const cardsRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 85%" } }
      )
      gsap.fromTo(".persona-card:nth-child(odd)",
        { opacity: 0, x: -28 },
        { opacity: 1, x: 0, duration: 0.65, ease: "power3.out", stagger: 0.12,
          clearProps: "transform",
          scrollTrigger: { trigger: cardsRef.current, start: "top 80%" } }
      )
      gsap.fromTo(".persona-card:nth-child(even)",
        { opacity: 0, x: 28 },
        { opacity: 1, x: 0, duration: 0.65, ease: "power3.out", stagger: 0.12,
          clearProps: "transform",
          scrollTrigger: { trigger: cardsRef.current, start: "top 80%" } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 px-5">
      <style>{`
        .persona-card {
          transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease;
        }
        .persona-card:hover {
          transform: translateY(-5px) scale(1.01);
          box-shadow: 0 20px 48px rgba(0,0,0,0.1), 0 0 0 1px rgba(167,139,250,0.12);
        }
        .persona-card:hover .persona-shape-0 {
          transform: scale(1.18) translate(-8px, -8px);
          opacity: 0.7 !important;
        }
        .persona-card:hover .persona-shape-1 {
          transform: scale(1.1) translate(-4px, -5px);
          opacity: 0.5 !important;
        }
        .persona-card:hover .persona-shape-2 {
          transform: scale(1.05) translate(-2px, -3px);
          opacity: 0.32 !important;
        }
      `}</style>

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div ref={headRef} className="text-center mb-14" style={{ opacity: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5" style={{
            background: "rgba(124,58,237,0.07)",
            border: "1px solid rgba(124,58,237,0.18)",
          }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#7c3aed" }} />
            <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#7c3aed" }}>Built for teams</span>
          </div>
          <h2 className="font-bold tracking-tight mb-4" style={{
            fontSize: "clamp(26px, 3.2vw, 42px)",
            letterSpacing: "-0.04em",
            color: "#1d1d1f",
          }}>
            Built for every role{" "}
            <span className="gradient-text">on your team.</span>
          </h2>
          <p className="text-[15px] leading-relaxed max-w-md mx-auto" style={{ color: "#6e6e73" }}>
            Whether you&apos;re onboarding, architecting, or auditing — DBStencil fits into your workflow.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PERSONAS.map((p) => (
            <div
              key={p.key}
              className="persona-card relative rounded-[18px] overflow-hidden flex flex-col"
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                padding: "24px 24px 24px 28px",
                minHeight: 170,
                opacity: 0,
              }}
            >
              {/* Left stripe */}
              <div className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full" style={{ background: p.stripe }} />

              {/* Shape cluster */}
              <PersonaShapes shape={p.shape} color={p.color} cardBg={p.bg} />

              {/* Badge */}
              <div className="flex items-center gap-2.5 mb-auto relative z-10">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{
                  background: `${p.color}15`,
                  border: `1px solid ${p.color}28`,
                }}>
                  <ShapeSvg shape={p.shape} color={p.color} size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: p.color }}>
                  {p.title}
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-[13px] leading-[1.65] relative z-10" style={{ color: "#4a4a4f" }}>
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
