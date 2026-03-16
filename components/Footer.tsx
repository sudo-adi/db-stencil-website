"use client"

export function Footer() {
  return (
    <footer
      className="px-6 py-12"
      style={{ borderTop: "1px solid rgba(139,92,246,0.07)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="5" height="5" rx="1" fill="white" fillOpacity="0.9" />
              <rect x="8" y="1" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
              <rect x="1" y="8" width="5" height="5" rx="1" fill="white" fillOpacity="0.6" />
              <rect x="8" y="8" width="5" height="5" rx="1" fill="white" fillOpacity="0.9" />
            </svg>
          </div>
          <span className="text-xs font-semibold" style={{ color: "#1e3347" }}>DBStencil</span>
        </div>

        <div className="flex items-center gap-6">
          {["Docs", "Privacy", "Terms"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs transition-colors duration-200"
              style={{ color: "#1e3347" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#4a3b6e")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#1e3347")}
            >
              {link}
            </a>
          ))}
        </div>

        <p className="text-xs" style={{ color: "#1e3347" }}>
          © 2025 DBStencil
        </p>
      </div>
    </footer>
  )
}
