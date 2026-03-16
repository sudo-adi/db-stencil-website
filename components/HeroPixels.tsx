"use client"

function seeded(seed: number) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}
const rng = seeded(77)
const r = (min: number, max: number) => min + rng() * (max - min)

const DURATION = 95
const MIN_DIST  = 7   // minimum % distance between any two spawn points

function pickSpawn(): { left: number; top: number } {
  // Randomly choose: right edge strip or bottom edge strip
  if (rng() < 0.5) {
    return { left: r(85, 115), top: r(-5, 105) }   // right strip
  } else {
    return { left: r(0, 100),  top: r(85, 115) }   // bottom strip
  }
}

function buildPlus(count: number) {
  const placed: { id: number; left: number; top: number; delay: number; opacity: number }[] = []
  let attempts = 0
  while (placed.length < count && attempts < count * 200) {
    attempts++
    const { left, top } = pickSpawn()
    const tooClose = placed.some(p => {
      const dx = left - p.left
      const dy = top  - p.top
      return Math.sqrt(dx * dx + dy * dy) < MIN_DIST
    })
    if (!tooClose) {
      placed.push({
        id: placed.length,
        left,
        top,
        delay:   -r(0, DURATION),
        opacity:  r(0.55, 0.95),
      })
    }
  }
  return placed
}

const PLUS = buildPlus(80)
const SIZE      = 22
const THICKNESS = 10

export function HeroPixels() {
  return (
    <>
      <style>{`
        @keyframes plus-drift {
          from { transform: translate(60px, 60px); }
          to   { transform: translate(calc(-100vw - 60px), calc(-100vh - 60px)); }
        }
      `}</style>
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ borderRadius: "inherit" }}
      >
        {PLUS.map(p => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              top:  `${p.top}%`,
              width:  `${SIZE}px`,
              height: `${SIZE}px`,
              opacity: p.opacity,
              animation: `plus-drift ${DURATION}s linear ${p.delay}s infinite`,
              willChange: "transform",
            }}
          >
            <svg
              width={SIZE} height={SIZE}
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              fill="#7c3aed"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x={0}                    y={(SIZE - THICKNESS) / 2} width={SIZE}      height={THICKNESS} />
              <rect x={(SIZE - THICKNESS) / 2} y={0}                   width={THICKNESS} height={SIZE}      />
            </svg>
          </div>
        ))}
      </div>
    </>
  )
}
