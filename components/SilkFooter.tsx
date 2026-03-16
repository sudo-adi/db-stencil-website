"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// Stars distributed from bottom-right → top-left diagonal
const SPARKLES = [
  // bottom-right cluster (dense)
  { top: "78%", left: "88%", size: 16, delay: 0.0, dur: 2.2 },
  { top: "85%", left: "78%", size: 12, delay: 0.5, dur: 1.9 },
  { top: "70%", left: "92%", size: 10, delay: 1.1, dur: 2.5 },
  { top: "88%", left: "68%", size: 8,  delay: 0.3, dur: 1.7 },
  { top: "75%", left: "82%", size: 14, delay: 1.4, dur: 2.1 },
  { top: "65%", left: "75%", size: 9,  delay: 0.8, dur: 2.4 },
  { top: "92%", left: "85%", size: 7,  delay: 2.1, dur: 1.8 },
  { top: "80%", left: "95%", size: 11, delay: 0.6, dur: 2.3 },
  { top: "68%", left: "86%", size: 6,  delay: 1.3, dur: 2.0 },
  { top: "90%", left: "58%", size: 9,  delay: 0.9, dur: 1.6 },
  // mid diagonal
  { top: "55%", left: "65%", size: 11, delay: 1.0, dur: 2.0 },
  { top: "50%", left: "72%", size: 7,  delay: 0.2, dur: 1.8 },
  { top: "45%", left: "55%", size: 13, delay: 1.6, dur: 2.3 },
  { top: "38%", left: "62%", size: 8,  delay: 0.7, dur: 1.6 },
  { top: "42%", left: "46%", size: 6,  delay: 1.9, dur: 2.6 },
  { top: "60%", left: "58%", size: 10, delay: 1.2, dur: 2.1 },
  { top: "52%", left: "80%", size: 7,  delay: 0.4, dur: 1.9 },
  { top: "35%", left: "70%", size: 9,  delay: 2.2, dur: 2.4 },
  { top: "48%", left: "42%", size: 6,  delay: 0.1, dur: 1.7 },
  { top: "62%", left: "48%", size: 8,  delay: 1.5, dur: 2.0 },
  // top-left cluster (sparse)
  { top: "28%", left: "36%", size: 10, delay: 0.4, dur: 2.0 },
  { top: "20%", left: "26%", size: 7,  delay: 1.3, dur: 1.9 },
  { top: "14%", left: "18%", size: 9,  delay: 0.9, dur: 2.2 },
  { top: "10%", left: "32%", size: 6,  delay: 1.7, dur: 1.7 },
  { top: "22%", left: "10%", size: 8,  delay: 0.6, dur: 2.4 },
  { top: "8%",  left: "8%",  size: 11, delay: 1.0, dur: 2.1 },
  { top: "18%", left: "40%", size: 6,  delay: 2.3, dur: 1.8 },
  { top: "32%", left: "22%", size: 8,  delay: 0.5, dur: 2.5 },
  { top: "6%",  left: "22%", size: 7,  delay: 1.8, dur: 1.6 },
  { top: "26%", left: "48%", size: 5,  delay: 0.3, dur: 2.3 },
  // extra fill across the card
  { top: "15%", left: "58%", size: 7,  delay: 1.1, dur: 2.0 },
  { top: "72%", left: "38%", size: 6,  delay: 0.7, dur: 1.9 },
  { top: "40%", left: "30%", size: 8,  delay: 2.0, dur: 2.2 },
  { top: "58%", left: "20%", size: 5,  delay: 1.4, dur: 1.7 },
]

function Sparkle({ top, left, size, delay, dur, id }: typeof SPARKLES[0] & { id: number }) {
  const gid = `sg-${id}`
  return (
    <svg
      viewBox="0 0 24 24"
      style={{
        position: "absolute",
        top, left,
        width: size,
        height: size,
        opacity: 0,
        zIndex: 5,
        animation: `sparkle-pulse ${dur}s ease-in-out ${delay}s infinite`,
        pointerEvents: "none",
      }}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <path
        d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"
        fill={`url(#${gid})`}
      />
    </svg>
  )
}

export function SilkFooter() {
  const sectionRef   = useRef<HTMLElement>(null)
  const lineRef      = useRef<HTMLDivElement>(null)
  const contentRef   = useRef<HTMLDivElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const bottomRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      })
      tl.fromTo(lineRef.current,
          { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" })
        .fromTo(contentRef.current,
          { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.3)
        .fromTo(watermarkRef.current,
          { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" }, 0.4)
        .fromTo(bottomRef.current,
          { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.7)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={sectionRef}
      style={{ padding: "0 20px 28px", background: "#f5f5f7" }}
    >
      <style>{`
        @keyframes sparkle-pulse {
          0%, 100% { opacity: 0; transform: scale(0.4) rotate(0deg); }
          40%       { opacity: 1; transform: scale(1) rotate(15deg); }
          65%       { opacity: 0.6; transform: scale(0.85) rotate(20deg); }
        }
      `}</style>

      {/* Card */}
      <div style={{
        position: "relative",
        borderRadius: "28px",
        overflow: "hidden",
        minHeight: "520px",
        border: "1px solid rgba(124,58,237,0.14)",
        boxShadow: "0 8px 48px rgba(124,58,237,0.1), 0 2px 8px rgba(0,0,0,0.06)",
        background: "#0f0a1e",
      }}>

        {/* Background glow */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(109,40,217,0.22) 0%, rgba(76,29,149,0.1) 40%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)",
        }} />

        {/* Sparkles — z-index 5, in front of watermark (z-index 2) */}
        {SPARKLES.map((s, i) => <Sparkle key={i} id={i} {...s} />)}

        {/* Upper content */}
        <div style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "64px 24px 0",
        }}>
          <div ref={lineRef} style={{
            width: "36px", height: "2px", borderRadius: "2px",
            background: "linear-gradient(90deg,#a78bfa,#7c3aed)",
            transformOrigin: "center", transform: "scaleX(0)",
            marginBottom: "28px",
          }} />

          <div ref={contentRef} style={{ opacity: 0 }}>
            <p style={{
              fontSize: "15px",
              color: "rgba(220,210,255,0.85)",
              lineHeight: 1.7,
              marginBottom: "32px",
              maxWidth: "340px",
            }}>
              Design schemas visually.<br />Ship with confidence.
            </p>

            <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", justifyContent: "center" }}>
              {[
                { label: "Features", href: "#features" },
                { label: "Docs",     href: "/docs" },
                { label: "Privacy",  href: "/privacy" },
                { label: "Terms",    href: "/terms" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{ fontSize: "13px", color: "rgba(220,210,255,0.92)", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#e9d5ff")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(220,210,255,0.92)")}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* DB STENCIL. watermark — z-index 2 (behind sparkles at z-5) */}
        <div ref={watermarkRef} style={{
          position: "absolute",
          bottom: "-12px",
          left: 0, right: 0,
          zIndex: 2,
          pointerEvents: "none",
          userSelect: "none",
          opacity: 0,
        }}>
          <div style={{
            textAlign: "center",
            whiteSpace: "nowrap",
            fontSize: "clamp(5rem, 15vw, 16rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 0.88,
            background: "linear-gradient(to bottom, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            maskImage: "linear-gradient(to bottom, black 0%, black 45%, transparent 88%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 45%, transparent 88%)",
          }}>
            DB STENCIL.
          </div>
        </div>

        {/* Bottom bar */}
        <div ref={bottomRef} style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          zIndex: 20,
          padding: "16px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: 0,
        }}>
          <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "-0.01em", color: "rgba(220,210,255,0.4)" }}>
            DB <span style={{ color: "rgba(167,139,250,0.6)" }}>Stencil</span>
          </span>
          <span style={{ fontSize: "11px", color: "rgba(196,181,253,0.3)" }}>
            © {new Date().getFullYear()}
          </span>
        </div>

      </div>
    </footer>
  )
}
