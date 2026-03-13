import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function DataNodes() {
  const groupRef = useRef()
  const count = 30

  const { positions, colors } = useMemo(() => {
    const pos = []
    const col = []
    const palette = [
      new THREE.Color('#00f5ff'),
      new THREE.Color('#b347ea'),
      new THREE.Color('#00ff88'),
    ]
    for (let i = 0; i < count; i++) {
      pos.push(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      )
      const c = palette[Math.floor(Math.random() * palette.length)]
      col.push(c.r, c.g, c.b)
    }
    return { positions: new Float32Array(pos), colors: new Float32Array(col) }
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.04
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.08} vertexColors sizeAttenuation />
      </points>
    </group>
  )
}

function GlowSphere() {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1.6, 64, 64]}>
        <MeshDistortMaterial
          color="#00f5ff"
          attach="material"
          distort={0.35}
          speed={1.5}
          roughness={0}
          wireframe
          opacity={0.12}
          transparent
        />
      </Sphere>
      <Sphere args={[1.4, 32, 32]}>
        <MeshDistortMaterial
          color="#b347ea"
          attach="material"
          distort={0.2}
          speed={2}
          roughness={0.1}
          opacity={0.06}
          transparent
        />
      </Sphere>
    </Float>
  )
}

function Ring({ radius, axis, color, speed }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * speed
      if (axis === 'x') ref.current.rotation.x = t
      if (axis === 'y') ref.current.rotation.y = t
      if (axis === 'z') ref.current.rotation.z = t
    }
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.008, 8, 100]} />
      <meshBasicMaterial color={color} opacity={0.25} transparent />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0" style={{ pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} color="#00f5ff" intensity={2} />
        <pointLight position={[-5, -5, 5]} color="#b347ea" intensity={1.5} />

        <Stars radius={50} depth={30} count={3000} factor={2} saturation={0} fade speed={0.5} />

        <GlowSphere />
        <DataNodes />
        <Ring radius={2.2} axis="y" color="#00f5ff" speed={0.3} />
        <Ring radius={2.8} axis="x" color="#b347ea" speed={0.2} />
        <Ring radius={3.2} axis="z" color="#00ff88" speed={0.15} />
      </Canvas>
    </div>
  )
}
