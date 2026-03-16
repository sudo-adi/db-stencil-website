"use client"

import { useState, useRef, useEffect } from "react"

const faqs = [
  {
    id: "live-db",
    question: "Does DBStencil connect to my live database?",
    answer: "No. DBStencil works on schemas only — you can import a SQL dump or write DBML directly. Your database credentials are never needed.",
  },
  {
    id: "databases",
    question: "Which databases are supported?",
    answer: "PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, CockroachDB, Oracle, and Snowflake. We add more with each release.",
  },
  {
    id: "export-sql",
    question: "Can I export to SQL?",
    answer: "Yes. Export clean DDL scripts for any supported database. Switch dialects with one click — no manual rewrites.",
  },
  {
    id: "dbml",
    question: "How does the DBML editor work?",
    answer: "The canvas and DBML editor stay in sync in real time. Edit either one and the other updates instantly.",
  },
  {
    id: "team-plan",
    question: "Is there a team plan?",
    answer: "Yes — real-time collaboration, shared workspaces, and version history are available on the team tier.",
  },
]

function FAQItem({
  faq,
  isOpen,
  onToggle,
  index,
}: {
  faq: (typeof faqs)[0]
  isOpen: boolean
  onToggle: () => void
  index: number
}) {
  const answerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (answerRef.current) {
      setHeight(isOpen ? answerRef.current.scrollHeight : 0)
    }
  }, [isOpen])

  return (
    <div
      className="faq-item"
      style={{
        opacity: 0,
        transform: "translateY(16px)",
        animationFillMode: "forwards",
        animation: `faqIn 0.5s cubic-bezier(0.16,1,0.3,1) ${index * 0.07 + 0.1}s forwards`,
      }}
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className="text-[15px] font-medium pr-6 transition-colors duration-200"
          style={{ color: isOpen ? "#7c3aed" : "#1d1d1f" }}
        >
          {faq.question}
        </span>

        {/* Animated +/× icon */}
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: isOpen ? "rgba(124,58,237,0.1)" : "rgba(0,0,0,0.04)",
            color: isOpen ? "#7c3aed" : "#86868b",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {/* Animated answer panel */}
      <div
        style={{
          height,
          overflow: "hidden",
          transition: "height 0.38s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div ref={answerRef}>
          <p
            className="text-sm leading-relaxed pb-5 pr-12"
            style={{ color: "#6e6e73" }}
          >
            {faq.answer}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div
        className="h-px w-full transition-all duration-300"
        style={{
          background: isOpen
            ? "linear-gradient(to right, rgba(124,58,237,0.25), rgba(124,58,237,0.06))"
            : "rgba(0,0,0,0.07)",
        }}
      />
    </div>
  )
}

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section id="faq" className="py-28 px-6 overflow-hidden">
      <style>{`
        @keyframes faqIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#7c3aed" }}>
            FAQ
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "#1d1d1f", letterSpacing: "-0.025em" }}>
            Frequently asked{" "}
            <span className="gradient-text">questions.</span>
          </h2>
        </div>

        {/* Accordion */}
        <div
          className="rounded-2xl px-6 overflow-hidden"
          style={{
            background: "#ffffff",
            border: "1px solid rgba(124,58,237,0.1)",
            boxShadow: "0 4px 32px rgba(124,58,237,0.07), 0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              index={i}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
