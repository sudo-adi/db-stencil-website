"use client"

import { useEffect, useRef } from "react"

type V3 = [number, number, number]
const PHI = (1 + Math.sqrt(5)) / 2

const SHAPES: Record<string, { verts: V3[]; edges: [number, number][] }> = {
  ico: {
    verts: [[-1,PHI,0],[1,PHI,0],[-1,-PHI,0],[1,-PHI,0],[0,-1,PHI],[0,1,PHI],[0,-1,-PHI],[0,1,-PHI],[PHI,0,-1],[PHI,0,1],[-PHI,0,-1],[-PHI,0,1]],
    edges: [[0,1],[0,5],[0,7],[0,10],[0,11],[1,5],[1,7],[1,8],[1,9],[2,3],[2,4],[2,10],[2,11],[3,4],[3,6],[3,8],[3,9],[4,5],[4,9],[4,11],[5,9],[5,11],[6,7],[6,8],[6,10],[7,8],[7,10],[8,9],[9,11],[10,11]],
  },
  box: {
    verts: [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],
    edges: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],
  },
  oct: {
    verts: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],
    edges: [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]],
  },
  dodec: {
    verts: [[-1,-1,-1],[-1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1],[1,-1,1],[1,1,-1],[1,1,1],[0,-1/PHI,-PHI],[0,-1/PHI,PHI],[0,1/PHI,-PHI],[0,1/PHI,PHI],[-1/PHI,-PHI,0],[-1/PHI,PHI,0],[1/PHI,-PHI,0],[1/PHI,PHI,0],[-PHI,0,-1/PHI],[-PHI,0,1/PHI],[PHI,0,-1/PHI],[PHI,0,1/PHI]],
    edges: [[0,8],[0,12],[0,16],[1,9],[1,12],[1,17],[2,10],[2,13],[2,16],[3,11],[3,13],[3,17],[4,8],[4,14],[4,18],[5,9],[5,14],[5,19],[6,10],[6,15],[6,18],[7,11],[7,15],[7,19],[8,10],[9,11],[12,14],[13,15],[16,17],[18,19]],
  },
  tetra: {
    verts: [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],
    edges: [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],
  },
}

function rx(v: V3, a: number): V3 { const c=Math.cos(a),s=Math.sin(a); return [v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c] }
function ry(v: V3, a: number): V3 { const c=Math.cos(a),s=Math.sin(a); return [v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c] }
function rz(v: V3, a: number): V3 { const c=Math.cos(a),s=Math.sin(a); return [v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]] }

interface ShapeCfg {
  type: keyof typeof SHAPES
  pos: V3
  rotSpeed: V3
  scale: number
  phase: V3
}

const CARD_CONFIGS: Record<string, ShapeCfg[]> = {
  canvas:  [{ type:"ico",   pos:[1.4,-1.0,-0.5], rotSpeed:[0.18,0.28,0.10], scale:1.1, phase:[0.0,1.2,2.4] }, { type:"box",  pos:[2.8,-2.0,-1.0], rotSpeed:[0.12,0.20,0.18], scale:0.7, phase:[1.0,0.5,1.8] }],
  code:    [{ type:"dodec", pos:[1.6,-0.8,-0.5], rotSpeed:[0.14,0.22,0.12], scale:1.0, phase:[0.5,1.5,0.8] }, { type:"tetra",pos:[3.0,-2.2,-0.8], rotSpeed:[0.22,0.16,0.20], scale:0.75,phase:[2.0,0.3,1.5] }],
  export:  [{ type:"oct",   pos:[1.5,-1.2,-0.4], rotSpeed:[0.20,0.14,0.24], scale:1.1, phase:[1.0,2.0,0.5] }, { type:"ico",  pos:[3.2,-0.6,-1.2], rotSpeed:[0.10,0.30,0.14], scale:0.7, phase:[2.5,0.8,1.2] }],
  history: [{ type:"box",   pos:[1.8,-0.9,-0.6], rotSpeed:[0.16,0.26,0.12], scale:1.0, phase:[0.8,1.8,0.2] }, { type:"oct",  pos:[3.0,-2.4,-0.5], rotSpeed:[0.24,0.12,0.22], scale:0.8, phase:[1.5,0.7,2.1] }],
  import:  [{ type:"tetra", pos:[1.6,-1.4,-0.5], rotSpeed:[0.26,0.18,0.16], scale:1.2, phase:[1.3,0.9,2.3] }, { type:"dodec",pos:[3.4,-0.8,-1.0], rotSpeed:[0.12,0.24,0.20], scale:0.7, phase:[0.6,2.2,1.4] }],
  share:   [{ type:"dodec", pos:[1.5,-1.0,-0.5], rotSpeed:[0.14,0.20,0.18], scale:1.0, phase:[2.2,0.5,1.8] }, { type:"ico",  pos:[3.0,-2.0,-0.8], rotSpeed:[0.20,0.28,0.10], scale:0.7, phase:[0.2,1.4,0.6] }],
}

const FOCAL = 1 / Math.tan((60 * Math.PI / 180) / 2)
const CAM_Z = 6

export function CardShape3D({ variant, color }: { variant: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio, 1.5)
    const setSize = () => {
      canvas.width  = Math.round(canvas.clientWidth  * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
    }
    setSize()
    const ro = new ResizeObserver(setSize)
    ro.observe(canvas)

    const cfgs = CARD_CONFIGS[variant] ?? CARD_CONFIGS.canvas
    const state = cfgs.map(cfg => ({ cfg }))

    // Draw once — static, no animation
    const draw = () => {
      const W = canvas.width, H = canvas.height
      const halfH = H / 2
      ctx.clearRect(0, 0, W, H)

      for (const s of state) {
        const { verts, edges } = SHAPES[s.cfg.type]
        const pts = verts.map(v => {
          // Fixed rotation from phase values — gives a nice static angle
          let p = rx(v, s.cfg.phase[0])
          p = ry(p, s.cfg.phase[1])
          p = rz(p, s.cfg.phase[2])
          const vx = p[0] * s.cfg.scale + s.cfg.pos[0]
          const vy = p[1] * s.cfg.scale + s.cfg.pos[1]
          const vz = p[2] * s.cfg.scale + s.cfg.pos[2]
          const dz = CAM_Z - vz
          if (dz <= 0) return null
          const f = FOCAL / dz * halfH
          return [vx * f * dpr, -vy * f * dpr] as [number, number]
        })

        ctx.strokeStyle = color
        ctx.globalAlpha = 0.28
        ctx.lineWidth   = dpr * 1.1
        ctx.beginPath()
        for (const [a, b] of edges) {
          const pa = pts[a], pb = pts[b]
          if (!pa || !pb) continue
          ctx.moveTo(pa[0], pa[1])
          ctx.lineTo(pb[0], pb[1])
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    draw()
    const ro2 = new ResizeObserver(() => draw())
    ro2.observe(canvas)

    return () => { ro.disconnect(); ro2.disconnect() }
  }, [variant, color])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: "absolute",
        bottom: 0, right: 0,
        width: "65%", height: "75%",
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse 100% 100% at 85% 85%, black 20%, rgba(0,0,0,0.5) 55%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 100% 100% at 85% 85%, black 20%, rgba(0,0,0,0.5) 55%, transparent 80%)",
        zIndex: 0,
      }}
    />
  )
}
