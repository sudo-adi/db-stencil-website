"use client"

import { useState } from "react"

export function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 pl-3.5 pr-2.5 py-2.5 rounded-2xl"
      style={{
        backgroundColor: "rgba(255,255,255,0.92)",
        border: "1px solid rgba(124,58,237,0.16)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        boxShadow: "0 4px 24px rgba(124,58,237,0.12), 0 1px 0 rgba(255,255,255,0.8) inset",
        animation: "slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      }}
    >
      {/* Pulse dot */}
      <span
        className="w-1.5 h-1.5 rounded-full animate-pulse shrink-0"
        style={{ background: "#7c3aed" }}
      />

      {/* Text */}
      <span className="text-xs leading-snug" style={{ color: "#3d1f8c", fontWeight: 500, letterSpacing: "-0.01em" }}>
        Public beta — export to 8 databases
      </span>

      {/* What's new pill */}
      <a
        href="#"
        className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-semibold no-underline shrink-0"
        style={{
          background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(79,70,229,0.1))",
          border: "1px solid rgba(124,58,237,0.2)",
          color: "#7c3aed",
          letterSpacing: "-0.01em",
          transition: "background 0.15s ease",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "linear-gradient(135deg, rgba(124,58,237,0.16), rgba(79,70,229,0.16))" }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(79,70,229,0.1))" }}
      >
        What&apos;s new →
      </a>

      {/* Dismiss */}
      <button
        onClick={() => setDismissed(true)}
        className="flex items-center justify-center w-5 h-5 rounded-lg shrink-0 ml-0.5"
        style={{ color: "#86868b", background: "transparent", border: "none", cursor: "pointer", transition: "color 0.15s ease" }}
        aria-label="Dismiss"
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#1d1d1f" }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#86868b" }}
      >
        <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
          <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
      `}</style>
    </div>
  )
}
