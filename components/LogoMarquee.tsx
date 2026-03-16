"use client"

const companies = [
  "Notion",
  "Stripe",
  "Linear",
  "Vercel",
  "Figma",
  "Atlassian",
  "GitLab",
  "Shopify",
  "Twilio",
  "Cloudflare",
  "HashiCorp",
  "Datadog",
]

export function LogoMarquee() {
  return (
    <section
      className="py-10 px-6"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <p
        className="text-xs uppercase tracking-widest text-center mb-6"
        style={{ color: "#3d3c55" }}
      >
        Trusted by engineers at
      </p>

      <div
        className="overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "fit-content",
            animation: "marquee 30s linear infinite",
          }}
        >
          {[...companies, ...companies].map((company, i) => (
            <div
              key={`${company}-${i}`}
              className="mx-2 flex-shrink-0 px-4 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                color: "#3d3c55",
              }}
            >
              {company}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
