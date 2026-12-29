import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function IntelligenceCore() {
  const rigRef = useRef(null)
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)
  const ringThreeRef = useRef(null)
  const scrollStateRef = useRef({ y: 0, smoothedY: 0 })

  const coreWireGeo = useMemo(() => new THREE.IcosahedronGeometry(1.18, 1), [])
  const coreEdgesGeo = useMemo(() => new THREE.EdgesGeometry(coreWireGeo), [coreWireGeo])

  useEffect(() => {
    const handleScroll = () => {
      scrollStateRef.current.y = window.scrollY || 0
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      coreWireGeo.dispose()
      coreEdgesGeo.dispose()
    }
  }, [coreWireGeo, coreEdgesGeo])

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05)
    const s = scrollStateRef.current
    const prevSmoothed = s.smoothedY
    s.smoothedY = THREE.MathUtils.lerp(s.smoothedY, s.y, 0.1)
    const scrollRatio = Math.min(s.smoothedY / 900, 1.5)
    const scrollImpulse = (s.smoothedY - prevSmoothed) * 0.0028

    if (rigRef.current) {
      rigRef.current.rotation.y += clampedDelta * 0.14 + scrollImpulse

      const targetX = state.pointer.y * 0.16 + scrollRatio * 0.34
      const targetZ = -state.pointer.x * 0.12 + scrollRatio * 0.14
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        0.18 + targetX,
        0.06,
      )
      rigRef.current.rotation.z = THREE.MathUtils.lerp(
        rigRef.current.rotation.z,
        targetZ,
        0.06,
      )
      const scale = Math.max(0.84, 1 - scrollRatio * 0.12)
      rigRef.current.scale.setScalar(scale)
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += clampedDelta * 0.18 + scrollImpulse * 1.6
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= clampedDelta * 0.12 + scrollImpulse * 1.2
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.z += clampedDelta * 0.09 + scrollImpulse * 1.4
    }
  })

  return (
    <group ref={rigRef} rotation={[0.18, 0.45, 0]}>
      {/* Central dark satin faceted body */}
      <mesh>
        <icosahedronGeometry args={[1.02, 0]} />
        <meshStandardMaterial
          color="#161B18"
          roughness={0.34}
          metalness={0.72}
          flatShading
        />
      </mesh>

      {/* Precision geometric wireframe cage */}
      <lineSegments geometry={coreEdgesGeo}>
        <lineBasicMaterial color="#4C5950" transparent opacity={0.72} />
      </lineSegments>

      {/* Inner signal core */}
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#C6FF4D"
          emissive="#C6FF4D"
          emissiveIntensity={0.65}
          roughness={0.25}
          metalness={0.2}
        />
      </mesh>

      {/* Primary orbital arc + acid-green node */}
      <group rotation={[1.15, 0.25, 0.4]}>
        <mesh ref={ringOneRef}>
          <torusGeometry args={[1.68, 0.012, 12, 96]} />
          <meshStandardMaterial color="#4A564D" roughness={0.5} metalness={0.4} />
          <mesh position={[1.68, 0, 0]}>
            <sphereGeometry args={[0.058, 16, 16]} />
            <meshBasicMaterial color="#C6FF4D" />
          </mesh>
        </mesh>
      </group>

      {/* Secondary orbital arc + off-white node */}
      <group rotation={[-0.82, 0.68, -0.3]}>
        <mesh ref={ringTwoRef}>
          <torusGeometry args={[2.02, 0.009, 12, 112]} />
          <meshStandardMaterial color="#303832" roughness={0.6} metalness={0.3} />
          <mesh position={[-2.02, 0, 0]}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshBasicMaterial color="#F4F5F0" />
          </mesh>
        </mesh>
      </group>

      {/* Tertiary accent ring */}
      <group rotation={[0.35, -1.05, 0.9]}>
        <mesh ref={ringThreeRef}>
          <torusGeometry args={[1.4, 0.008, 10, 88]} />
          <meshStandardMaterial
            color="#C6FF4D"
            emissive="#C6FF4D"
            emissiveIntensity={0.35}
            transparent
            opacity={0.5}
          />
          <mesh position={[0, 1.4, 0]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshBasicMaterial color="#C6FF4D" />
          </mesh>
        </mesh>
      </group>
    </group>
  )
}

export default function HeroSceneCanvas({ isVisible }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isVisible ? 'always' : 'demand'}
      camera={{ position: [0, 0.15, 6.2], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} color="#F4F5F0" />
      <directionalLight position={[4.5, 4, 5]} intensity={1.6} color="#F4F5F0" />
      <directionalLight position={[-4, -2.5, -3]} intensity={0.55} color="#8BA090" />
      <pointLight position={[2.8, 1.8, 2.2]} intensity={2.1} distance={9} color="#C6FF4D" />
      <IntelligenceCore />
    </Canvas>
  )
}
