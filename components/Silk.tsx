"use client"

import { useEffect, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform float uTime;
uniform vec2  uResolution;
uniform vec3  uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uNoiseIntensity;
uniform float uRotation;

varying vec2 vUv;

vec3 mod289(vec3 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 mod289(vec4 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314*r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

float fbm(vec3 p) {
  float val = 0.0;
  float amp  = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 6; i++) {
    val  += amp * snoise(p * freq);
    amp  *= 0.5;
    freq *= 2.0;
  }
  return val;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  // Rotation
  float c = cos(uRotation);
  float s = sin(uRotation);
  uv = mat2(c, -s, s, c) * (uv - vec2(0.5 * aspect, 0.5)) + vec2(0.5 * aspect, 0.5);

  vec3 p = vec3(uv * uScale, uTime * uSpeed * 0.1);
  float n = fbm(p);
  n += 0.5 * fbm(p * 2.0 + vec3(1.7, 9.2, 0.0));

  // Silk color: vary brightness based on noise
  float brightness = 0.55 + 0.45 * n;
  vec3 silkColor = uColor * brightness;

  // Subtle highlight streaks
  float streak = smoothstep(0.55, 0.75, n) * 0.18;
  silkColor += vec3(streak);

  // Edge vignette
  vec2 centeredUv = vUv - 0.5;
  float vignette = 1.0 - dot(centeredUv * 1.4, centeredUv * 1.4);
  vignette = clamp(vignette, 0.0, 1.0);

  silkColor *= (0.7 + 0.3 * vignette);

  gl_FragColor = vec4(silkColor, 1.0);
}
`

function SilkMesh({
  color,
  speed,
  scale,
  noiseIntensity,
  rotation,
}: {
  color: [number, number, number]
  speed: number
  scale: number
  noiseIntensity: number
  rotation: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const { size } = useThree()

  const uniforms = useRef({
    uTime:          { value: 0 },
    uResolution:    { value: new THREE.Vector2(size.width, size.height) },
    uColor:         { value: new THREE.Vector3(...color) },
    uSpeed:         { value: speed },
    uScale:         { value: scale },
    uNoiseIntensity:{ value: noiseIntensity },
    uRotation:      { value: rotation },
  })

  useEffect(() => {
    uniforms.current.uResolution.value.set(size.width, size.height)
  }, [size])

  useFrame(({ clock }) => {
    uniforms.current.uTime.value = clock.getElapsedTime()
  })

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
      />
    </mesh>
  )
}

export interface SilkProps {
  color?: [number, number, number]
  speed?: number
  scale?: number
  noiseIntensity?: number
  rotation?: number
  className?: string
  style?: React.CSSProperties
}

export function Silk({
  color = [0.033, 0.569, 0.698], // #7c3aed in linear RGB
  speed = 1.0,
  scale = 1.0,
  noiseIntensity = 1.5,
  rotation = 0,
  className = "",
  style,
}: SilkProps) {
  return (
    <Canvas
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      orthographic
      camera={{ zoom: 1, position: [0, 0, 1] }}
      gl={{ antialias: false, alpha: false }}
      dpr={[1, 1.5]}
    >
      <SilkMesh
        color={color}
        speed={speed}
        scale={scale}
        noiseIntensity={noiseIntensity}
        rotation={rotation}
      />
    </Canvas>
  )
}
