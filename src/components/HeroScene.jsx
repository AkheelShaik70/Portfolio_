import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Core({ reduce }) {
  const g = useRef()
  const r1 = useRef()
  const r2 = useRef()
  useFrame((s, dt) => {
    if (reduce) return
    g.current.rotation.y += dt * 0.25
    g.current.rotation.x += dt * 0.1
    r1.current.rotation.z += dt * 0.4
    r2.current.rotation.x -= dt * 0.3
    g.current.position.x += (s.pointer.x * 0.4 - g.current.position.x) * 0.05
    g.current.position.y += (s.pointer.y * 0.3 - g.current.position.y) * 0.05
  })
  return (
    <group>
      <group ref={g}>
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.55} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#0a1f3a" emissive="#00D5C0" emissiveIntensity={0.5} metalness={0.8} roughness={0.25} flatShading />
        </mesh>
      </group>
      <mesh ref={r1} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[1.9, 0.012, 8, 120]} />
        <meshBasicMaterial color="#8B5CF6" />
      </mesh>
      <mesh ref={r2} rotation={[0, 1.1, 0]}>
        <torusGeometry args={[2.2, 0.01, 8, 120]} />
        <meshBasicMaterial color="#00D5C0" />
      </mesh>
    </group>
  )
}

export default function HeroScene({ reduce }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.6], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={30} color="#00E5FF" />
      <pointLight position={[-3, -2, 2]} intensity={20} color="#8B5CF6" />
      <Core reduce={reduce} />
    </Canvas>
  )
}
