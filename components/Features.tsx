"use client"

import React, { useRef, useEffect, useState, useCallback } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { CardShapes } from "./CardShapes"

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  {
    variant: "canvas",
    label: "Canvas",
    title: "Visual Canvas",
    description: "Drag tables, draw relations, rearrange freely. An infinite canvas built for clarity.",
    icon: ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M3 14h7v7H3z", "M14 14h7v7h-7z"],
    accent: "#7c3aed",
    shapeColor: "#7c3aed",
    bg: "#f4f1ff",
    border: "rgba(124,58,237,0.13)",
    stripe: "linear-gradient(180deg, #7c3aed, #4f46e5)",
    gif: null,
  },
  {
    variant: "code",
    label: "DBML Editor",
    title: "DBML Editor",
    description: "Write DBML and watch the diagram update live. Or draw first, get clean code out.",
    icon: ["M16 18l6-6-6-6", "M8 6l-6 6 6 6"],
    accent: "#0ea5e9",
    shapeColor: "#0ea5e9",
    bg: "#eef9ff",
    border: "rgba(14,165,233,0.13)",
    stripe: "linear-gradient(180deg, #0ea5e9, #0284c7)",
    gif: null,
  },
  {
    variant: "export",
    label: "Export",
    title: "Multi-DB Export",
    description: "Generate SQL for PostgreSQL, MySQL, SQLite and more. Switch dialects in one click.",
    icon: ["M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4", "M7 10l5 5 5-5", "M12 15V3"],
    accent: "#f97316",
    shapeColor: "#f97316",
    bg: "#fff7ed",
    border: "rgba(249,115,22,0.13)",
    stripe: "linear-gradient(180deg, #f97316, #ea580c)",
    gif: null,
  },
  {
    variant: "history",
    label: "History",
    title: "Version History",
    description: "Every edit is tracked. Step back to any previous state and restore in one click.",
    icon: ["M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8", "M3 3v5h5", "M12 7v5l4 2"],
    accent: "#ef4444",
    shapeColor: "#ef4444",
    bg: "#fff5f5",
    border: "rgba(239,68,68,0.13)",
    stripe: "linear-gradient(180deg, #ef4444, #dc2626)",
    gif: null,
  },
  {
    variant: "import",
    label: "Import",
    title: "Smart Inference",
    description: "Paste a SQL dump. DBStencil parses your tables, column types, and foreign keys instantly.",
    icon: ["M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"],
    accent: "#ec4899",
    shapeColor: "#ec4899",
    bg: "#fff0f9",
    border: "rgba(236,72,153,0.13)",
    stripe: "linear-gradient(180deg, #ec4899, #db2777)",
    gif: null,
  },
  {
    variant: "share",
    label: "Share",
    title: "Share & Embed",
    description: "Share a read-only link, embed in Notion or Confluence, export as SVG or PNG.",
    icon: ["M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8", "M16 6l-4-4-4 4", "M12 2v13"],
    accent: "#14b8a6",
    shapeColor: "#14b8a6",
    bg: "#f0fdfa",
    border: "rgba(20,184,166,0.13)",
    stripe: "linear-gradient(180deg, #14b8a6, #0d9488)",
    gif: null,
  },
]

// Floating GIF preview that follows the cursor
function GifPopup({ card, x, y, visible }: {
  card: typeof CARDS[number]
  x: number
  y: number
  visible: boolean
}) {
  const POPUP_W = 300
  const POPUP_H = 200

  // Keep popup within viewport
  const left = Math.min(x + 16, window.innerWidth - POPUP_W - 16)
  const top  = Math.min(y + 16, window.innerHeight - POPUP_H - 16)

  return (
    <div
      style={{
        position: "fixed",
        left,
        top,
        width: POPUP_W,
        zIndex: 9999,
        pointerEvents: "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1) translateY(0px)" : "scale(0.94) translateY(6px)",
        transition: "opacity 0.18s ease, transform 0.18s ease",
      }}
    >
      <div style={{
        borderRadius: "14px",
        overflow: "hidden",
        background: "#0f0a1e",
        border: `1px solid ${card.accent}40`,
        boxShadow: `0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px ${card.accent}20`,
      }}>
        {/* GIF area */}
        <div style={{
          height: POPUP_H,
          background: `linear-gradient(135deg, ${card.accent}12, ${card.accent}06)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}>
          {card.gif ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.gif} alt={card.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: `${card.accent}22`,
                border: `1px solid ${card.accent}40`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke={card.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {card.icon.map((d, i) => <path key={i} d={d} />)}
                </svg>
              </div>
              <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.02em" }}>
                Demo coming soon
              </span>
            </>
          )}
        </div>

        {/* Label strip */}
        <div style={{
          padding: "8px 12px",
          borderTop: `1px solid ${card.accent}20`,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%",
            background: card.accent,
            boxShadow: `0 0 6px ${card.accent}`,
          }} />
          <span style={{ fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
            {card.title}
          </span>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({
  card,
  area,
  onHover,
  onLeave,
  onClick,
}: {
  card: typeof CARDS[number]
  area: string
  onHover: (card: typeof CARDS[number], x: number, y: number) => void
  onLeave: () => void
  onClick: (card: typeof CARDS[number]) => void
}) {
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    onHover(card, e.clientX, e.clientY)
  }, [card, onHover])

  return (
    <div
      className="feat-card relative rounded-[16px] overflow-hidden flex flex-col transition-all duration-300"
      style={{
        gridArea: area,
        background: card.bg,
        border: `1px solid ${card.border}`,
        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        padding: "22px 22px 22px 26px",
        minHeight: 180,
        cursor: "pointer",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={onLeave}
      onClick={() => onClick(card)}
    >
      {/* Colored left stripe */}
      <div className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full" style={{ background: card.stripe }} />

      {/* Filled 3D shapes — bottom-right cluster */}
      <CardShapes variant={card.variant} color={card.shapeColor} cardBg={card.bg} />

      {/* Icon + label */}
      <div className="flex items-center gap-2.5 mb-auto relative z-10">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0" style={{
          background: `${card.accent}18`,
          border: `1px solid ${card.accent}30`,
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke={card.accent} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            {card.icon.map((d, i) => <path key={i} d={d} />)}
          </svg>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: card.accent }}>
          {card.label}
        </span>
      </div>

      {/* Text */}
      <div className="mt-6 relative z-10">
        <h3 className="font-semibold mb-1.5 leading-snug" style={{
          fontSize: "14px",
          color: "#1d1d1f",
          letterSpacing: "-0.02em",
        }}>
          {card.title}
        </h3>
        <p className="text-[12.5px] leading-[1.6]" style={{ color: "#6e6e73" }}>
          {card.description}
        </p>
      </div>
    </div>
  )
}

function ModalPopup({ card, onClose }: { card: typeof CARDS[number]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 99999,
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        animation: "modal-bg-in 0.2s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: "min(680px, 92vw)",
          borderRadius: "20px",
          overflow: "hidden",
          background: "#0f0a1e",
          border: `1px solid ${card.accent}40`,
          boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${card.accent}20`,
          animation: "modal-in 0.22s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* GIF / placeholder area */}
        <div style={{
          height: 380,
          background: `linear-gradient(135deg, ${card.accent}14, ${card.accent}06)`,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 12,
          position: "relative",
        }}>
          {card.gif ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.gif} alt={card.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <>
              <div style={{
                width: 56, height: 56, borderRadius: "16px",
                background: `${card.accent}22`, border: `1px solid ${card.accent}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke={card.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {card.icon.map((d, i) => <path key={i} d={d} />)}
                </svg>
              </div>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)" }}>Demo coming soon</span>
            </>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 12, right: 12,
              width: 32, height: 32, borderRadius: "50%",
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "rgba(255,255,255,0.6)",
              transition: "background 0.15s",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.15)")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)")}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 2l8 8M10 2L2 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Footer */}
        <div style={{
          padding: "16px 20px",
          borderTop: `1px solid ${card.accent}20`,
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: card.accent, boxShadow: `0 0 8px ${card.accent}`,
          }} />
          <div>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{card.title}</p>
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{card.description}</p>
          </div>
          <span style={{ marginLeft: "auto", fontSize: "10px", color: "rgba(255,255,255,0.2)" }}>ESC to close</span>
        </div>
      </div>
    </div>
  )
}

export function Features() {
  const headRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [popup, setPopup] = useState<{ card: typeof CARDS[number]; x: number; y: number; visible: boolean } | null>(null)
  const [modal, setModal] = useState<typeof CARDS[number] | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleClick = useCallback((card: typeof CARDS[number]) => {
    setModal(card)
  }, [])

  const handleHover = useCallback((card: typeof CARDS[number], x: number, y: number) => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setPopup({ card, x, y, visible: true })
  }, [])

  const handleLeave = useCallback(() => {
    setPopup(p => p ? { ...p, visible: false } : null)
    hideTimer.current = setTimeout(() => setPopup(null), 200)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 85%" } }
      )
      gsap.fromTo(".feat-card",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.07,
          clearProps: "transform",
          scrollTrigger: { trigger: gridRef.current, start: "top 80%" } }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="features" className="py-28 px-5">
      <style>{`
        .feat-card:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 16px 48px rgba(0,0,0,0.12), 0 0 0 1px rgba(167,139,250,0.15);
        }
        .feat-card:hover .card-shape-0 {
          transform: rotate(var(--r0, 0deg)) scale(1.18) translate(-8px, -8px);
          opacity: 0.7 !important;
        }
        .feat-card:hover .card-shape-1 {
          transform: rotate(var(--r1, 0deg)) scale(1.1) translate(-4px, -5px);
          opacity: 0.5 !important;
        }
        .feat-card:hover .card-shape-2 {
          transform: rotate(var(--r2, 0deg)) scale(1.05) translate(-2px, -3px);
          opacity: 0.32 !important;
        }
        .feat-grid {
          display: grid;
          gap: 10px;
          grid-template-columns: 1.3fr 1fr 1fr;
          grid-template-areas:
            "big  b  c"
            "big  d  e"
            "f    f  f";
        }
        @media (max-width: 768px) {
          .feat-grid { grid-template-columns: 1fr; grid-template-areas: "big""b""c""d""e""f"; }
        }
      `}</style>

      {/* Header */}
      <div ref={headRef} className="text-center mb-14 max-w-xl mx-auto" style={{ opacity: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5" style={{
          background: "rgba(124,58,237,0.07)",
          border: "1px solid rgba(124,58,237,0.18)",
        }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#7c3aed" }} />
          <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "#7c3aed" }}>Capabilities</span>
        </div>
        <h2 className="font-bold tracking-tight mb-4" style={{
          fontSize: "clamp(26px, 3.2vw, 42px)",
          letterSpacing: "-0.04em",
          color: "#1d1d1f",
        }}>
          Everything you need to{" "}
          <span className="gradient-text">ship faster.</span>
        </h2>
        <p className="text-[15px] leading-relaxed" style={{ color: "#6e6e73" }}>
          From first sketch to production migration, DBStencil keeps your data model clean and shareable.
        </p>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="feat-grid max-w-5xl mx-auto">
        <FeatureCard card={CARDS[0]} area="big" onHover={handleHover} onLeave={handleLeave} onClick={handleClick} />
        <FeatureCard card={CARDS[1]} area="b"   onHover={handleHover} onLeave={handleLeave} onClick={handleClick} />
        <FeatureCard card={CARDS[2]} area="c"   onHover={handleHover} onLeave={handleLeave} onClick={handleClick} />
        <FeatureCard card={CARDS[3]} area="d"   onHover={handleHover} onLeave={handleLeave} onClick={handleClick} />
        <FeatureCard card={CARDS[4]} area="e"   onHover={handleHover} onLeave={handleLeave} onClick={handleClick} />
        <FeatureCard card={CARDS[5]} area="f"   onHover={handleHover} onLeave={handleLeave} onClick={handleClick} />
      </div>

      {/* Full modal on click */}
      {modal && <ModalPopup card={modal} onClose={() => setModal(null)} />}

      {/* Floating popup — rendered outside cards so it's never clipped */}
      {popup && (
        <GifPopup
          card={popup.card}
          x={popup.x}
          y={popup.y}
          visible={popup.visible}
        />
      )}
    </section>
  )
}
