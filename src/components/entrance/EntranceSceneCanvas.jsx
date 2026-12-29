import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSeed;
  attribute float aRadius;
  attribute float aAngle;

  uniform float uWarpOffset;
  uniform float uBurst;
  uniform float uOpacity;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vAccent;

  void main() {
    float zRange = 38.0;
    float zPos = mod(position.z + uWarpOffset, zRange) - 34.0;
    float radialExpand = 1.0 + uBurst * (1.8 + aSeed * 1.4);

    vec3 pos = vec3(
      cos(aAngle) * aRadius * radialExpand,
      sin(aAngle) * aRadius * radialExpand,
      zPos
    );

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depthFade = smoothstep(-34.0, -14.0, zPos) * (1.0 - smoothstep(0.5, 4.0, zPos));

    vAlpha = depthFade * uOpacity * (0.45 + 0.55 * aSeed);
    vAccent = step(0.68, aSeed);

    float size = (2.2 + aSeed * 2.8 + uBurst * 2.4) * (14.0 / max(-mvPosition.z, 1.8));
    gl_PointSize = clamp(size * uPixelRatio, 1.5, 18.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;
  varying float vAccent;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float diamond = abs(uv.x) + abs(uv.y);
    if (diamond > 0.48) discard;

    float edge = 1.0 - smoothstep(0.26, 0.48, diamond);
    vec3 color = mix(vec3(0.95, 0.96, 0.94), vec3(0.776, 1.0, 0.302), vAccent);
    gl_FragColor = vec4(color, edge * vAlpha);
  }
`

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function PortalWarpScene({ progressRef }) {
  const { camera, gl } = useThree()
  const rigRef = useRef(null)
  const coreGroupRef = useRef(null)
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)
  const shockwaveRef = useRef(null)
  const gatesGroupRef = useRef(null)

  const gateCount = 16

  const {
    gateGeo,
    coreGeo,
    coreEdgesGeo,
    innerOctaGeo,
    ringOneGeo,
    ringTwoGeo,
    shockwaveGeo,
    particleGeo,
    particleMat,
  } = useMemo(() => {
    const octBase = new THREE.RingGeometry(2.55, 2.58, 8)
    const gGeo = new THREE.EdgesGeometry(octBase)
    octBase.dispose()

    const cGeo = new THREE.IcosahedronGeometry(0.92, 0)
    const cEdgesBase = new THREE.IcosahedronGeometry(1.12, 1)
    const cEdges = new THREE.EdgesGeometry(cEdgesBase)
    cEdgesBase.dispose()
    const iOcta = new THREE.OctahedronGeometry(0.42, 0)
    const rOne = new THREE.TorusGeometry(1.52, 0.016, 12, 96)
    const rTwo = new THREE.TorusGeometry(1.92, 0.012, 10, 96)
    const sGeo = new THREE.TorusGeometry(1.2, 0.025, 12, 96)

    const count = 950
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const radii = new Float32Array(count)
    const angles = new Float32Array(count)

    let seed = 4242
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < count; i += 1) {
      const r = 1.45 + nextRand() * 7.8
      const angle = nextRand() * Math.PI * 2
      const z = -34 + nextRand() * 38
      positions[i * 3] = Math.cos(angle) * r
      positions[i * 3 + 1] = Math.sin(angle) * r
      positions[i * 3 + 2] = z
      seeds[i] = nextRand()
      radii[i] = r
      angles[i] = angle
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    pGeo.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1))
    pGeo.setAttribute('aAngle', new THREE.BufferAttribute(angles, 1))

    const pMat = new THREE.ShaderMaterial({
      uniforms: {
        uWarpOffset: { value: 0 },
        uBurst: { value: 0 },
        uOpacity: { value: 1 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    })

    return {
      gateGeo: gGeo,
      coreGeo: cGeo,
      coreEdgesGeo: cEdges,
      innerOctaGeo: iOcta,
      ringOneGeo: rOne,
      ringTwoGeo: rTwo,
      shockwaveGeo: sGeo,
      particleGeo: pGeo,
      particleMat: pMat,
    }
  }, [gl])

  useEffect(() => {
    return () => {
      gateGeo.dispose()
      coreGeo.dispose()
      coreEdgesGeo.dispose()
      innerOctaGeo.dispose()
      ringOneGeo.dispose()
      ringTwoGeo.dispose()
      shockwaveGeo.dispose()
      particleGeo.dispose()
      particleMat.dispose()
    }
  }, [
    gateGeo,
    coreGeo,
    coreEdgesGeo,
    innerOctaGeo,
    ringOneGeo,
    ringTwoGeo,
    shockwaveGeo,
    particleGeo,
    particleMat,
  ])

  useFrame((state, delta) => {
    const p = Math.min(Math.max(progressRef.current, 0), 1)
    const clampedDelta = Math.min(delta, 0.05)

    // Phase curves:
    // 0.00 -> 0.58: Warp acceleration down 3D tunnel toward central core
    // 0.58 -> 0.72: Core alignment lock & energy surge
    // 0.72 -> 1.00: Outward expansion past camera & portal reveal
    const diveT = easeInOutCubic(Math.min(p / 0.62, 1))
    const burstT = p > 0.6 ? easeOutExpo(Math.min((p - 0.6) / 0.4, 1)) : 0
    const fadeOut = p > 0.72 ? 1 - Math.min((p - 0.72) / 0.28, 1) : 1

    // Camera dive + subtle interactive pointer steering
    const targetCamZ = 10.8 - diveT * 6.9 - burstT * 2.4
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.22)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.65, 0.08)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, state.pointer.y * 0.45, 0.08)
    camera.rotation.z = THREE.MathUtils.lerp(
      camera.rotation.z,
      (1 - diveT) * -0.14 + state.pointer.x * -0.04,
      0.1,
    )
    camera.lookAt(0, 0, -2.2)

    if (rigRef.current) {
      rigRef.current.rotation.y += clampedDelta * (0.4 + (1 - burstT) * 0.6)
    }

    // Central core spin-up, lock, and camera fly-through expansion
    if (coreGroupRef.current) {
      const coreScale = 0.45 + diveT * 0.72 + burstT * 6.2
      coreGroupRef.current.scale.setScalar(coreScale)
      coreGroupRef.current.position.z = -3.8 + diveT * 2.1 + burstT * 6.4
      coreGroupRef.current.rotation.y += clampedDelta * (1.2 + burstT * 2.2)
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        0.22 + state.pointer.y * 0.18,
        0.1,
      )
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += clampedDelta * (1.8 + burstT * 2.5)
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= clampedDelta * (1.3 + burstT * 2.0)
    }

    // Shockwave ring surge
    if (shockwaveRef.current) {
      const waveScale = 0.2 + burstT * 11.5
      shockwaveRef.current.scale.setScalar(waveScale)
      shockwaveRef.current.material.opacity = burstT > 0.02 ? (1 - burstT) * 0.85 : 0
    }

    // Stream 16 octagonal tunnel gates past camera
    if (gatesGroupRef.current) {
      const children = gatesGroupRef.current.children
      const travel = diveT * 22 + burstT * 14
      for (let i = 0; i < children.length; i += 1) {
        const gate = children[i]
        const baseZ = -30 + i * 2.3
        const z = ((baseZ + travel + 32) % 36.8) - 32
        gate.position.z = z
        gate.rotation.z = i * 0.14 + state.clock.elapsedTime * 0.18 * (i % 2 === 0 ? 1 : -1)
        const expand = 1 + burstT * 2.6
        gate.scale.setScalar(expand)
        const zFade = Math.max(0, Math.min(1, (z + 32) / 14)) * (1 - Math.max(0, (z - 1) / 3.8))
        gate.material.opacity = zFade * fadeOut * (i % 4 === 0 ? 0.65 : 0.28)
      }
    }

    // Update hyperspace particles
    particleMat.uniforms.uWarpOffset.value = diveT * 28 + burstT * 16
    particleMat.uniforms.uBurst.value = burstT
    particleMat.uniforms.uOpacity.value = fadeOut
  })

  const gateIndices = useMemo(() => Array.from({ length: gateCount }, (_, i) => i), [gateCount])

  return (
    <>
      <ambientLight intensity={0.45} color="#F4F5F0" />
      <directionalLight position={[4, 5, 6]} intensity={1.8} color="#F4F5F0" />
      <pointLight position={[0, 0, 2]} intensity={2.6} distance={18} color="#C6FF4D" />

      {/* Hyperspace diamond particle tunnel */}
      <points geometry={particleGeo} material={particleMat} />

      {/* Receding 3D octagonal architecture gates */}
      <group ref={gatesGroupRef}>
        {gateIndices.map((idx) => (
          <lineSegments key={idx} geometry={gateGeo}>
            <lineBasicMaterial
              color={idx % 4 === 0 ? '#C6FF4D' : '#3C4940'}
              transparent
              opacity={0.35}
            />
          </lineSegments>
        ))}
      </group>

      {/* Central kinetic singularity core */}
      <group ref={coreGroupRef} position={[0, 0, -3.8]}>
        <group ref={rigRef}>
          <mesh geometry={coreGeo}>
            <meshStandardMaterial
              color="#141916"
              roughness={0.28}
              metalness={0.82}
              flatShading
            />
          </mesh>
          <lineSegments geometry={coreEdgesGeo}>
            <lineBasicMaterial color="#6D7E73" transparent opacity={0.78} />
          </lineSegments>
          <mesh geometry={innerOctaGeo}>
            <meshStandardMaterial
              color="#C6FF4D"
              emissive="#C6FF4D"
              emissiveIntensity={1.1}
              roughness={0.2}
            />
          </mesh>
        </group>

        <group rotation={[1.1, 0.3, 0.25]}>
          <mesh ref={ringOneRef} geometry={ringOneGeo}>
            <meshStandardMaterial
              color="#C6FF4D"
              emissive="#C6FF4D"
              emissiveIntensity={0.65}
            />
          </mesh>
        </group>

        <group rotation={[-0.85, 0.55, -0.4]}>
          <mesh ref={ringTwoRef} geometry={ringTwoGeo}>
            <meshStandardMaterial color="#8BA090" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Outward shockwave pulse ring */}
      <mesh ref={shockwaveRef} geometry={shockwaveGeo} position={[0, 0, -1]}>
        <meshBasicMaterial color="#C6FF4D" transparent opacity={0} />
      </mesh>
    </>
  )
}

export default function EntranceSceneCanvas({ progressRef }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop="always"
      camera={{ position: [0, 0, 10.8], fov: 50, near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <PortalWarpScene progressRef={progressRef} />
    </Canvas>
  )
}
