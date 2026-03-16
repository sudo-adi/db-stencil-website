"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

type GeoType = "icosahedron" | "octahedron" | "torus" | "dodecahedron" | "box"

interface ShapeConfig {
  geo: GeoType
  position: [number, number, number]
  rotation: [number, number, number]
  rotSpeed: [number, number, number]
  driftAmp: [number, number, number]
  driftFreq: [number, number, number]
  scale: number
  edgeColor: string
  edgeOpacity: number
}

function seeded(seed: number) {
  let s = seed
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
}
function range(r: () => number, min: number, max: number) { return min + r() * (max - min) }

// Wireframe-only palette — edges visible on white bg
const EDGE_COLORS = [
  { color: "#7c3aed", opacity: 0.35 }, // violet
  { color: "#6d28d9", opacity: 0.28 }, // dark violet
  { color: "#8b5cf6", opacity: 0.3  }, // lighter violet
  { color: "#4f46e5", opacity: 0.25 }, // indigo
  { color: "#d97706", opacity: 0.22 }, // amber — warm complement
  { color: "#7c3aed", opacity: 0.32 },
  { color: "#4f46e5", opacity: 0.28 },
  { color: "#d97706", opacity: 0.2  },
  { color: "#8b5cf6", opacity: 0.25 },
]

const GEOS: GeoType[] = ["icosahedron","octahedron","torus","dodecahedron","box","icosahedron","octahedron","torus","dodecahedron"]

const ZONES: [number, number][] = [
  [-7, 3.5], [7, 3.5], [-7, -3.5], [7, -3.5],
  [-5.5, 0.5], [5.5, 0.5], [-3.5, 2.8], [3.5, 2.8], [0.5, -3.2],
]

function buildShapes(): ShapeConfig[] {
  const rng = seeded(314)
  return ZONES.map((zone, i) => {
    const e = EDGE_COLORS[i % EDGE_COLORS.length]
    return {
      geo: GEOS[i % GEOS.length],
      position: [zone[0] + range(rng, -0.8, 0.8), zone[1] + range(rng, -0.6, 0.6), range(rng, -4, -1)],
      rotation: [range(rng, 0, Math.PI * 2), range(rng, 0, Math.PI * 2), range(rng, 0, Math.PI * 2)],
      rotSpeed: [
        range(rng, 0.04, 0.13) * (rng() > 0.5 ? 1 : -1),
        range(rng, 0.04, 0.13) * (rng() > 0.5 ? 1 : -1),
        range(rng, 0.02, 0.08) * (rng() > 0.5 ? 1 : -1),
      ],
      driftAmp: [range(rng, 0.07, 0.2), range(rng, 0.07, 0.2), range(rng, 0.03, 0.1)],
      driftFreq: [range(rng, 0.2, 0.45), range(rng, 0.2, 0.45), range(rng, 0.15, 0.35)],
      scale: range(rng, 0.85, 1.8),
      edgeColor: e.color,
      edgeOpacity: e.opacity,
    }
  })
}

const SHAPES = buildShapes()

function useEdges(type: GeoType) {
  return useMemo(() => {
    let geo: THREE.BufferGeometry
    switch (type) {
      case "icosahedron":  geo = new THREE.IcosahedronGeometry(0.65, 0); break
      case "octahedron":   geo = new THREE.OctahedronGeometry(0.65, 0); break
      case "torus":        geo = new THREE.TorusGeometry(0.52, 0.2, 14, 28); break
      case "dodecahedron": geo = new THREE.DodecahedronGeometry(0.6, 0); break
      case "box":          geo = new THREE.BoxGeometry(0.85, 0.85, 0.85); break
    }
    const thresh = type === "torus" ? 15 : type === "dodecahedron" ? 1 : 30
    return new THREE.EdgesGeometry(geo, thresh)
  }, [type])
}

function Shape({ cfg }: { cfg: ShapeConfig }) {
  const groupRef = useRef<THREE.Group>(null!)
  const base = useRef(cfg.position)
  const t = useRef(Math.random() * 100)
  const edges = useEdges(cfg.geo)

  useFrame((_, delta) => {
    t.current += delta
    const g = groupRef.current
    g.rotation.x += cfg.rotSpeed[0] * delta
    g.rotation.y += cfg.rotSpeed[1] * delta
    g.rotation.z += cfg.rotSpeed[2] * delta
    g.position.x = base.current[0] + Math.sin(t.current * cfg.driftFreq[0]) * cfg.driftAmp[0]
    g.position.y = base.current[1] + Math.sin(t.current * cfg.driftFreq[1] + 1.3) * cfg.driftAmp[1]
    g.position.z = base.current[2] + Math.sin(t.current * cfg.driftFreq[2] + 2.7) * cfg.driftAmp[2]
  })

  return (
    <group ref={groupRef} position={cfg.position} rotation={cfg.rotation} scale={cfg.scale}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={cfg.edgeColor} transparent opacity={cfg.edgeOpacity} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1} />
      {SHAPES.map((cfg, i) => <Shape key={i} cfg={cfg} />)}
    </>
  )
}

export function HeroShapes() {
  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10], fov: 52 }}
      style={{ pointerEvents: "none", width: "100%", height: "100%" }}
    >
      <Scene />
    </Canvas>
  )
}
