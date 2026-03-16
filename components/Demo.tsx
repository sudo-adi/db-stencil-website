"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TiltedCard } from "./TiltedCard"

gsap.registerPlugin(ScrollTrigger)

// Schema UI that floats on top of the tilted card
function SchemaOverlay() {
  return (
    <div
      className="absolute inset-0 rounded-2xl overflow-hidden"
      style={{ background: "#f5f5f7" }}
    >
      {/* Toolbar */}
      <div
        className="flex items-center gap-2 px-4 py-2.5 shrink-0"
        style={{ borderBottom: "1px solid rgba(124,58,237,0.1)", background: "#ffffff" }}
      >
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#e9e4f5" }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#e9e4f5" }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#e9e4f5" }} />
        <div className="mx-auto text-[10px] font-mono" style={{ color: "#86868b" }}>schema.dbml — DBStencil</div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-full overflow-hidden">
        {/* Grid dots */}
        <svg className="absolute inset-0 w-full h-full" aria-hidden>
          <defs>
            <pattern id="g2" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="0.5" cy="0.5" r="0.5" fill="rgba(124,58,237,0.12)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#g2)" />
        </svg>

        {/* Relation lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
          <defs>
            <marker id="arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0 0 L6 3 L0 6" stroke="rgba(124,58,237,0.5)" strokeWidth="1" fill="none" />
            </marker>
          </defs>
          <path d="M 215 105 C 265 105 275 168 320 168" stroke="rgba(124,58,237,0.4)" strokeWidth="1.5" fill="none" markerEnd="url(#arr2)" />
          <path d="M 470 195 C 505 195 515 262 545 262" stroke="rgba(109,40,217,0.35)" strokeWidth="1.5" fill="none" markerEnd="url(#arr2)" />
        </svg>

        {/* Table: users */}
        <div
          className="absolute rounded-xl overflow-hidden"
          style={{ left: "7%", top: "10%", width: "186px", background: "#ffffff", border: "1px solid rgba(124,58,237,0.15)", boxShadow: "0 2px 16px rgba(124,58,237,0.08)" }}
        >
          <div className="px-3 py-1.5 flex items-center gap-2" style={{ borderBottom: "1px solid rgba(124,58,237,0.1)", background: "rgba(124,58,237,0.05)" }}>
            <div className="w-1.5 h-1.5 rounded" style={{ background: "#7c3aed" }} />
            <span className="text-[11px] font-semibold font-mono" style={{ color: "#1d1d1f" }}>users</span>
          </div>
          {[["id","uuid",true],["email","text",false],["name","text",false],["created_at","timestamp",false]].map(([n,t,pk]) => (
            <div key={String(n)} className="flex items-center gap-2 px-3 py-1" style={{ borderBottom: "1px solid rgba(124,58,237,0.06)" }}>
              {pk ? <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><circle cx="4" cy="4" r="3" stroke="#f59e0b" strokeWidth="1.2"/><circle cx="4" cy="4" r="1.2" fill="#f59e0b"/></svg> : <div className="w-1.5 h-1.5" />}
              <span className="text-[10px] font-mono flex-1" style={{ color: "#6e6e73" }}>{String(n)}</span>
              <span className="text-[9px] font-mono" style={{ color: "#86868b" }}>{String(t)}</span>
            </div>
          ))}
        </div>

        {/* Table: posts */}
        <div
          className="absolute rounded-xl overflow-hidden"
          style={{ left: "34%", top: "20%", width: "186px", background: "#ffffff", border: "1px solid rgba(109,40,217,0.18)", boxShadow: "0 2px 16px rgba(109,40,217,0.07)" }}
        >
          <div className="px-3 py-1.5 flex items-center gap-2" style={{ borderBottom: "1px solid rgba(109,40,217,0.1)", background: "rgba(109,40,217,0.05)" }}>
            <div className="w-1.5 h-1.5 rounded" style={{ background: "#6d28d9" }} />
            <span className="text-[11px] font-semibold font-mono" style={{ color: "#1d1d1f" }}>posts</span>
          </div>
          {[["id","uuid",true],["user_id","uuid",false],["title","text",false],["body","text",false]].map(([n,t,pk]) => (
            <div key={String(n)} className="flex items-center gap-2 px-3 py-1" style={{ borderBottom: "1px solid rgba(124,58,237,0.06)" }}>
              {pk ? <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><circle cx="4" cy="4" r="3" stroke="#f59e0b" strokeWidth="1.2"/><circle cx="4" cy="4" r="1.2" fill="#f59e0b"/></svg> : <div className="w-1.5 h-1.5" />}
              <span className="text-[10px] font-mono flex-1" style={{ color: "#6e6e73" }}>{String(n)}</span>
              <span className="text-[9px] font-mono" style={{ color: "#86868b" }}>{String(t)}</span>
            </div>
          ))}
        </div>

        {/* Table: comments */}
        <div
          className="absolute rounded-xl overflow-hidden"
          style={{ right: "5%", top: "36%", width: "175px", background: "#ffffff", border: "1px solid rgba(139,92,246,0.15)", boxShadow: "0 2px 16px rgba(139,92,246,0.07)" }}
        >
          <div className="px-3 py-1.5 flex items-center gap-2" style={{ borderBottom: "1px solid rgba(139,92,246,0.1)", background: "rgba(139,92,246,0.05)" }}>
            <div className="w-1.5 h-1.5 rounded" style={{ background: "#8b5cf6" }} />
            <span className="text-[11px] font-semibold font-mono" style={{ color: "#1d1d1f" }}>comments</span>
          </div>
          {[["id","uuid",true],["post_id","uuid",false],["body","text",false]].map(([n,t,pk]) => (
            <div key={String(n)} className="flex items-center gap-2 px-3 py-1" style={{ borderBottom: "1px solid rgba(124,58,237,0.06)" }}>
              {pk ? <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><circle cx="4" cy="4" r="3" stroke="#f59e0b" strokeWidth="1.2"/><circle cx="4" cy="4" r="1.2" fill="#f59e0b"/></svg> : <div className="w-1.5 h-1.5" />}
              <span className="text-[10px] font-mono flex-1" style={{ color: "#6e6e73" }}>{String(n)}</span>
              <span className="text-[9px] font-mono" style={{ color: "#86868b" }}>{String(t)}</span>
            </div>
          ))}
        </div>

        {/* DBML panel */}
        <div
          className="absolute bottom-5 left-5 rounded-lg overflow-hidden"
          style={{ width: "210px", background: "#ffffff", border: "1px solid rgba(124,58,237,0.12)", boxShadow: "0 2px 12px rgba(124,58,237,0.07)" }}
        >
          <div className="px-3 py-1 flex items-center" style={{ borderBottom: "1px solid rgba(124,58,237,0.08)", background: "rgba(124,58,237,0.04)" }}>
            <span className="text-[9px] uppercase tracking-wider font-semibold" style={{ color: "#86868b" }}>DBML</span>
          </div>
          <div className="px-3 py-2 font-mono text-[9px] leading-relaxed" style={{ color: "#6e6e73" }}>
            <span style={{ color: "#1d1d1f" }}>Table</span>{" "}<span style={{ color: "#7c3aed" }}>users</span>{" {"}<br />
            {"  "}<span style={{ color: "#6e6e73" }}>id</span>{" "}<span style={{ color: "#6d28d9" }}>uuid</span>{" [pk]"}<br />
            {"  "}<span style={{ color: "#6e6e73" }}>email</span>{" "}<span style={{ color: "#6d28d9" }}>text</span><br />
            {"}"}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Demo() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: textRef.current, start: "top 85%" },
      })
      gsap.fromTo(cardRef.current, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: { trigger: cardRef.current, start: "top 82%" },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="demo" className="relative py-20 px-6">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: "800px", height: "500px", background: "radial-gradient(ellipse, rgba(124,58,237,0.06) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="max-w-5xl mx-auto">
        <div ref={textRef} className="text-center mb-12" style={{ opacity: 0 }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#7c3aed" }}>Product</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "#1d1d1f", letterSpacing: "-0.025em" }}>
            Your schema, <span className="gradient-text">always clear.</span>
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#6e6e73" }}>
            Write DBML and watch the diagram update live. Or draw directly on the canvas.
          </p>

        </div>

        <div ref={cardRef} style={{ opacity: 0 }}>
          <TiltedCard
            imageSrc="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=60&fit=crop"
            altText="DBStencil schema editor"
            captionText="DBStencil — Schema Editor"
            containerHeight="480px"
            imageHeight="480px"
            imageWidth="100%"
            scaleOnHover={1.03}
            rotateAmplitude={8}
            displayOverlayContent
            overlayContent={<SchemaOverlay />}
            showTooltip
          />
        </div>
      </div>
    </section>
  )
}
