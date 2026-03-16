"use client"

import React, { useEffect, useState } from "react"

const NAV_LINKS = [
  { label: "Features",     href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ",          href: "#faq" },
]

export function Nav() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return (
    <div className="sticky top-0 z-50 w-full pointer-events-none" style={{ height: "72px" }}>
      <div className="absolute left-1/2 -translate-x-1/2 w-[92%] max-w-[920px] top-3 pointer-events-auto">
        <nav
          style={{
            borderRadius: "18px",
            backgroundColor: scrolled ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.82)",
            border: "1px solid rgba(0,0,0,0.08)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            boxShadow: scrolled
              ? "0 4px 28px rgba(0,0,0,0.11), 0 1px 0 rgba(255,255,255,0.7) inset"
              : "0 2px 16px rgba(0,0,0,0.06), 0 1px 0 rgba(255,255,255,0.6) inset",
            transition: "box-shadow 0.3s ease, background-color 0.3s ease",
          }}
        >
          {/* ── Main bar ─────────────────────────────────────────── */}
          <div className="h-[54px] flex items-center px-4 md:px-5 gap-2">

            {/* Logo */}
            <a href="/" className="flex items-center gap-2 shrink-0 no-underline">
              <div
                className="w-[26px] h-[26px] rounded-[7px] flex items-center justify-center shrink-0"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                  boxShadow: "0 2px 8px rgba(124,58,237,0.32)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="5" height="5" rx="1" fill="white" fillOpacity="0.95" />
                  <rect x="8" y="1" width="5" height="5" rx="1" fill="white" fillOpacity="0.55" />
                  <rect x="1" y="8" width="5" height="5" rx="1" fill="white" fillOpacity="0.55" />
                  <rect x="8" y="8" width="5" height="5" rx="1" fill="white" fillOpacity="0.95" />
                </svg>
              </div>
              <span style={{ color: "#1d1d1f", fontWeight: 600, fontSize: "0.9rem", letterSpacing: "-0.02em" }}>
                DBStencil
              </span>
            </a>

            {/* ── Desktop nav links ──────────────────────────────── */}
            <div className="hidden md:flex items-center gap-0.5 ml-4">
              {NAV_LINKS.map(link => (
                <NavLink key={link.label} href={link.href}>
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* ── Right side ────────────────────────────────────── */}
            <div className="ml-auto flex items-center gap-2">
              {/* Sign in — desktop */}
              <a
                href="#"
                className="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg text-sm no-underline"
                style={{ color: "#6e6e73", fontWeight: 450, letterSpacing: "-0.01em" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#1d1d1f" }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#6e6e73" }}
              >
                Sign in
              </a>

              {/* CTA */}
              <a
                href="/app"
                className="inline-flex items-center rounded-[10px] px-4 h-[34px] text-sm font-semibold no-underline"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                  color: "white",
                  boxShadow: "0 2px 10px rgba(124,58,237,0.28)",
                  letterSpacing: "-0.01em",
                  transition: "box-shadow 0.2s ease, transform 0.15s ease",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.boxShadow = "0 4px 20px rgba(124,58,237,0.44)"
                  el.style.transform = "translateY(-1px)"
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.boxShadow = "0 2px 10px rgba(124,58,237,0.28)"
                  el.style.transform = "translateY(0)"
                }}
              >
                Get Started
                <span className="ml-1 opacity-75">→</span>
              </a>

              {/* Hamburger — mobile only */}
              <button
                className="md:hidden flex flex-col items-center justify-center gap-[5px] w-8 h-8 cursor-pointer rounded-lg ml-1 shrink-0"
                onClick={() => setMobileOpen(v => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                style={{ background: "transparent", border: "none", padding: 0 }}
              >
                <span
                  className="block w-[18px] h-[1.5px] rounded-full"
                  style={{
                    background: "#1d1d1f",
                    transition: "transform 0.25s ease",
                    transform: mobileOpen ? "translateY(3.5px) rotate(45deg)" : "none",
                  }}
                />
                <span
                  className="block w-[18px] h-[1.5px] rounded-full"
                  style={{
                    background: "#1d1d1f",
                    transition: "transform 0.25s ease",
                    transform: mobileOpen ? "translateY(-3.5px) rotate(-45deg)" : "none",
                  }}
                />
              </button>
            </div>
          </div>

          {/* ── Mobile menu ──────────────────────────────────────── */}
          <div
            className="md:hidden overflow-hidden"
            style={{
              maxHeight: mobileOpen ? "280px" : "0",
              transition: "max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div
              className="px-3 pb-3 flex flex-col gap-0.5"
              style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
            >
              <div className="pt-2" />
              {NAV_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2.5 rounded-xl text-sm no-underline"
                  style={{ color: "#1d1d1f", fontWeight: 450, letterSpacing: "-0.01em" }}
                  onClick={() => setMobileOpen(false)}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.04)" }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#"
                className="px-3 py-2.5 rounded-xl text-sm no-underline"
                style={{ color: "#6e6e73", fontWeight: 450, letterSpacing: "-0.01em" }}
                onClick={() => setMobileOpen(false)}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.04)" }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent" }}
              >
                Sign in
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}

// ── Small helper ──────────────────────────────────────────────────────────────

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="px-3 py-1.5 rounded-lg text-sm no-underline"
      style={{
        color: "#6e6e73",
        fontWeight: 450,
        letterSpacing: "-0.01em",
        transition: "color 0.15s ease, background-color 0.15s ease",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.color = "#1d1d1f"
        el.style.backgroundColor = "rgba(0,0,0,0.04)"
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.color = "#6e6e73"
        el.style.backgroundColor = "transparent"
      }}
    >
      {children}
    </a>
  )
}
