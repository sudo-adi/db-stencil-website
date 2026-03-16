"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const W = mount.clientWidth
    const H = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100)
    camera.position.z = 8

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Cyan/sky/teal palette matching the app
    const colors = [0x06b6d4, 0x38bdf8, 0x14b8a6, 0x7dd3fc, 0x5eead4]

    const shapes: {
      mesh: THREE.LineSegments
      rotSpeed: THREE.Vector3
      floatPhase: THREE.Vector3
      floatAmp: THREE.Vector3
      basePos: THREE.Vector3
      t: number
    }[] = []

    function makeWireframe(geo: THREE.BufferGeometry, color: number, opacity: number) {
      const edges = new THREE.EdgesGeometry(geo)
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      return new THREE.LineSegments(edges, mat)
    }

    const configs: {
      geo: THREE.BufferGeometry
      color: number
      opacity: number
      pos: [number, number, number]
      scale: number
      rotSpeed: [number, number, number]
    }[] = [
      { geo: new THREE.IcosahedronGeometry(1, 0), color: colors[0], opacity: 0.5,  pos: [3.2, 0.5, -1],    scale: 1.4, rotSpeed: [0.18, 0.28, 0.1] },
      { geo: new THREE.OctahedronGeometry(1, 0),  color: colors[1], opacity: 0.42, pos: [-3.5, -1.2, -2],  scale: 1.2, rotSpeed: [0.25, 0.12, 0.22] },
      { geo: new THREE.TetrahedronGeometry(1, 0), color: colors[2], opacity: 0.45, pos: [5.5, -2.5, -3],   scale: 1.5, rotSpeed: [0.3, 0.2, 0.08] },
      { geo: new THREE.IcosahedronGeometry(1, 1), color: colors[3], opacity: 0.28, pos: [-5.0, 2.0, -4],   scale: 1.8, rotSpeed: [0.08, 0.25, 0.18] },
      { geo: new THREE.OctahedronGeometry(1, 0),  color: colors[4], opacity: 0.38, pos: [0.5, 3.5, -2.5],  scale: 0.9, rotSpeed: [0.22, 0.08, 0.3] },
      { geo: new THREE.TetrahedronGeometry(1, 0), color: colors[0], opacity: 0.32, pos: [-1.5, -3.5, -3.5], scale: 1.1, rotSpeed: [0.15, 0.32, 0.12] },
    ]

    for (const cfg of configs) {
      const mesh = makeWireframe(cfg.geo, cfg.color, cfg.opacity)
      mesh.scale.setScalar(cfg.scale)
      mesh.position.set(...cfg.pos)
      scene.add(mesh)
      shapes.push({
        mesh,
        rotSpeed: new THREE.Vector3(...cfg.rotSpeed),
        floatPhase: new THREE.Vector3(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2),
        floatAmp: new THREE.Vector3(0.15 + Math.random() * 0.1, 0.2 + Math.random() * 0.15, 0.1),
        basePos: new THREE.Vector3(...cfg.pos),
        t: Math.random() * Math.PI * 2,
      })
    }

    let mx = 0, my = 0
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener("mousemove", onMouse, { passive: true })

    let raf: number
    let last = performance.now()

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate)
      if (document.hidden) return
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      for (const s of shapes) {
        s.t += dt
        s.mesh.rotation.x += s.rotSpeed.x * dt
        s.mesh.rotation.y += s.rotSpeed.y * dt
        s.mesh.rotation.z += s.rotSpeed.z * dt
        s.mesh.position.x = s.basePos.x + Math.sin(s.t * 0.4 + s.floatPhase.x) * s.floatAmp.x + mx * 0.15
        s.mesh.position.y = s.basePos.y + Math.sin(s.t * 0.35 + s.floatPhase.y) * s.floatAmp.y + my * 0.1
      }
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(animate)

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener("mousemove", onMouse)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" aria-hidden />
}
