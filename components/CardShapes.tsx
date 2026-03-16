// Static filled SVG 3D shapes for feature card backgrounds
// Exact same approach as /app project cards — ShapeIcon + stacked cluster

type ShapeKey = "cube" | "pyramid" | "octahedron" | "icosahedron" | "dodecahedron"

const PHI = (1 + Math.sqrt(5)) / 2
const ICO_PTS: [number, number][] = [[12,3],[19.79,7.5],[19.79,16.5],[12,21],[4.21,16.5],[4.21,7.5]]
const ICO_OPACITY = [0.85, 0.55, 0.3, 0.45, 0.7, 1.0]
const DODE_INNER: [number, number][] = [[12,7],[16.76,10.46],[14.94,16.05],[9.06,16.05],[7.24,10.46]]
const DODE_OUTER: [number, number][] = [[17.59,4.31],[21.03,14.94],[12,21.5],[2.97,14.94],[6.41,4.31]]
const DODE_FACE_OPACITY = [0.7, 0.45, 0.35, 0.6, 0.9]
function pt([x, y]: [number, number]) { return `${x},${y}` }

function ShapeIcon({ shape, color, size = 24 }: { shape: ShapeKey; color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display:"block" }}>
      {shape === "cube" && <>
        <path d="M12 3L21 7.5L12 12L3 7.5Z"           fill={color} />
        <path d="M3 7.5L3 16.5L12 21L12 12Z"           fill={color} fillOpacity="0.7" />
        <path d="M21 7.5L21 16.5L12 21L12 12Z"         fill={color} fillOpacity="0.42" />
      </>}
      {shape === "pyramid" && <>
        <path d="M3 17.5L12 14L21 17.5L12 21Z"         fill={color} />
        <path d="M12 3L3 17.5L12 21Z"                  fill={color} fillOpacity="0.7" />
        <path d="M12 3L21 17.5L12 21Z"                 fill={color} fillOpacity="0.42" />
      </>}
      {shape === "octahedron" && <>
        <path d="M12 2.5L4.5 11L12 14.5Z"              fill={color} />
        <path d="M12 2.5L19.5 11L12 14.5Z"             fill={color} fillOpacity="0.52" />
        <path d="M4.5 11L12 21.5L12 14.5Z"             fill={color} fillOpacity="0.78" />
        <path d="M19.5 11L12 21.5L12 14.5Z"            fill={color} fillOpacity="0.32" />
      </>}
      {shape === "icosahedron" && ICO_PTS.map((p, i) => {
        const next = ICO_PTS[(i + 1) % 6]
        return <path key={i} d={`M12,12 L${pt(p)} L${pt(next)} Z`} fill={color} fillOpacity={ICO_OPACITY[i]} />
      })}
      {shape === "dodecahedron" && <>
        {DODE_INNER.map((ip, i) => {
          const nip = DODE_INNER[(i+1)%5], op = DODE_OUTER[i], nop = DODE_OUTER[(i+1)%5]
          return <path key={i} d={`M${pt(ip)} L${pt(op)} L${pt(nop)} L${pt(nip)} Z`} fill={color} fillOpacity={DODE_FACE_OPACITY[i]} />
        })}
        <path d={`M${DODE_INNER.map(pt).join(" L")} Z`} fill={color} />
      </>}
    </svg>
  )
}

// Same cluster config as project-card.tsx — anchored bottom-right
const CLUSTER = [
  { size: 200, bottom: -70, right: -70, rotate: 20  },
  { size: 145, bottom: 35,  right: -35, rotate: -14 },
  { size: 100, bottom: -22, right: 115, rotate: 38  },
]

const CARD_SHAPES: Record<string, ShapeKey> = {
  canvas:  "icosahedron",
  code:    "cube",
  export:  "octahedron",
  history: "dodecahedron",
  import:  "pyramid",
  share:   "cube",
}

export function CardShapes({ variant, color, cardBg }: { variant: string; color: string; cardBg: string }) {
  const shape = CARD_SHAPES[variant] ?? "icosahedron"

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ borderRadius: "inherit" }}>
      {CLUSTER.map((s, i) => (
        <div
          key={i}
          className={`absolute card-shape card-shape-${i}`}
          style={{
            bottom: s.bottom,
            right:  s.right,
            opacity: [0.55, 0.38, 0.24][i],
            transform: `rotate(${s.rotate}deg)`,
            transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
            willChange: "transform",
          }}
        >
          <ShapeIcon shape={shape} color={color} size={s.size} />
        </div>
      ))}
      {/* Vignette — fades shapes toward the content area */}
      <div className="absolute inset-0" style={{
        background: `radial-gradient(ellipse 75% 75% at 100% 100%, transparent 0%, ${cardBg} 68%)`,
      }} />
    </div>
  )
}
