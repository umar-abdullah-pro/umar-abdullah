import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function SystemArchitectureCore() {
  const rigRef = useRef(null)
  const outerCubeRef = useRef(null)
  const innerPolyRef = useRef(null)
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)

  const cubeGeo = useMemo(() => new THREE.BoxGeometry(1.74, 1.74, 1.74), [])
  const cubeEdgesGeo = useMemo(() => new THREE.EdgesGeometry(cubeGeo), [cubeGeo])
  const polyGeo = useMemo(() => new THREE.DodecahedronGeometry(0.92, 0), [])
  const polyEdgesGeo = useMemo(() => new THREE.EdgesGeometry(polyGeo), [polyGeo])

  useEffect(() => {
    return () => {
      cubeGeo.dispose()
      cubeEdgesGeo.dispose()
      polyGeo.dispose()
      polyEdgesGeo.dispose()
    }
  }, [cubeGeo, cubeEdgesGeo, polyGeo, polyEdgesGeo])

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05)

    if (rigRef.current) {
      rigRef.current.rotation.y += clampedDelta * 0.12
      const targetX = state.pointer.y * 0.18
      const targetZ = -state.pointer.x * 0.14
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        0.24 + targetX,
        0.05,
      )
      rigRef.current.rotation.z = THREE.MathUtils.lerp(
        rigRef.current.rotation.z,
        targetZ,
        0.05,
      )
    }

    if (outerCubeRef.current) {
      outerCubeRef.current.rotation.x += clampedDelta * 0.16
      outerCubeRef.current.rotation.y -= clampedDelta * 0.11
    }

    if (innerPolyRef.current) {
      innerPolyRef.current.rotation.y += clampedDelta * 0.22
      innerPolyRef.current.rotation.z -= clampedDelta * 0.09
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += clampedDelta * 0.2
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= clampedDelta * 0.14
    }
  })

  return (
    <group ref={rigRef} rotation={[0.24, -0.35, 0]}>
      {/* Outer kinetic architectural wireframe cube */}
      <lineSegments ref={outerCubeRef} geometry={cubeEdgesGeo}>
        <lineBasicMaterial color="#4C5950" transparent opacity={0.68} />
      </lineSegments>

      {/* Middle satin dodecahedron structure */}
      <group ref={innerPolyRef}>
        <mesh geometry={polyGeo}>
          <meshStandardMaterial
            color="#161B18"
            roughness={0.32}
            metalness={0.76}
            flatShading
          />
        </mesh>
        <lineSegments geometry={polyEdgesGeo}>
          <lineBasicMaterial color="#67776C" transparent opacity={0.62} />
        </lineSegments>

        {/* Inner glowing tensor core */}
        <mesh>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#C6FF4D"
            emissive="#C6FF4D"
            emissiveIntensity={0.68}
            roughness={0.22}
            metalness={0.2}
          />
        </mesh>
      </group>

      {/* Primary tilted orbital ring + signal crystal */}
      <group rotation={[1.05, 0.35, -0.25]}>
        <mesh ref={ringOneRef}>
          <torusGeometry args={[1.54, 0.011, 12, 96]} />
          <meshStandardMaterial color="#4A564D" roughness={0.5} metalness={0.4} />
          <mesh position={[1.54, 0, 0]} rotation={[0.4, 0.4, 0]}>
            <octahedronGeometry args={[0.068, 0]} />
            <meshBasicMaterial color="#C6FF4D" />
          </mesh>
        </mesh>
      </group>

      {/* Secondary orthogonal orbital ring + off-white signal node */}
      <group rotation={[-0.78, -0.52, 0.48]}>
        <mesh ref={ringTwoRef}>
          <torusGeometry args={[1.82, 0.008, 10, 96]} />
          <meshStandardMaterial
            color="#C6FF4D"
            emissive="#C6FF4D"
            emissiveIntensity={0.32}
            transparent
            opacity={0.48}
          />
          <mesh position={[-1.82, 0, 0]}>
            <octahedronGeometry args={[0.05, 0]} />
            <meshBasicMaterial color="#F4F5F0" />
          </mesh>
        </mesh>
      </group>
    </group>
  )
}

export default function AboutSceneCanvas({ isVisible }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isVisible ? 'always' : 'demand'}
      camera={{ position: [0, 0.1, 6.2], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} color="#F4F5F0" />
      <directionalLight position={[4, 4.5, 5]} intensity={1.55} color="#F4F5F0" />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#8BA090" />
      <pointLight position={[-2.4, 1.8, 2.4]} intensity={2.0} distance={9} color="#C6FF4D" />
      <SystemArchitectureCore />
    </Canvas>
  )
}
