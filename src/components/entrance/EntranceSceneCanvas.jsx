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
  uniform float uSpread;

  varying float vAlpha;
  varying float vAccent;

  void main() {
    float zRange = 36.0;
    float zPos = mod(position.z + uWarpOffset, zRange) - 32.0;
    float radialExpand = 1.0 + uBurst * (1.75 + aSeed * 1.35);

    vec3 pos = vec3(
      cos(aAngle) * aRadius * uSpread * radialExpand,
      sin(aAngle) * aRadius * uSpread * radialExpand,
      zPos
    );

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depthFade = smoothstep(-32.0, -13.0, zPos) * (1.0 - smoothstep(0.0, 3.8, zPos));

    vAlpha = depthFade * uOpacity * (0.45 + 0.55 * aSeed);
    vAccent = step(0.66, aSeed);

    float size = (2.1 + aSeed * 2.6 + uBurst * 2.2) * (13.0 / max(-mvPosition.z, 1.8));
    gl_PointSize = clamp(size * uPixelRatio, 1.5, 16.0);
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

    float edge = 1.0 - smoothstep(0.24, 0.48, diamond);
    vec3 color = mix(vec3(0.95, 0.96, 0.94), vec3(0.776, 1.0, 0.302), vAccent);
    gl_FragColor = vec4(color, edge * vAlpha);
  }
`

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4)
}

function PortalWarpScene({ progressRef, isMobile, onReady }) {
  const { camera, gl, size } = useThree()
  const rigRef = useRef(null)
  const coreGroupRef = useRef(null)
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)
  const shockwaveRef = useRef(null)
  const gatesGroupRef = useRef(null)
  const readyFiredRef = useRef(false)
  const pointerTiltRef = useRef({ x: 0, y: 0 })

  const gateCount = isMobile ? 10 : 14
  const particleCount = isMobile ? 420 : 780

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
    const octBase = new THREE.RingGeometry(2.45, 2.48, 8)
    const gGeo = new THREE.EdgesGeometry(octBase)
    octBase.dispose()

    const cGeo = new THREE.IcosahedronGeometry(0.9, 0)
    const cEdgesBase = new THREE.IcosahedronGeometry(1.1, 1)
    const cEdges = new THREE.EdgesGeometry(cEdgesBase)
    cEdgesBase.dispose()

    const iOcta = new THREE.OctahedronGeometry(0.4, 0)
    const rOne = new THREE.TorusGeometry(1.48, 0.016, 10, 80)
    const rTwo = new THREE.TorusGeometry(1.86, 0.012, 10, 80)
    const sGeo = new THREE.TorusGeometry(1.15, 0.025, 10, 80)

    const positions = new Float32Array(particleCount * 3)
    const seeds = new Float32Array(particleCount)
    const radii = new Float32Array(particleCount)
    const angles = new Float32Array(particleCount)

    let seed = 4242
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < particleCount; i += 1) {
      const r = 1.4 + nextRand() * 7.2
      const angle = nextRand() * Math.PI * 2
      const z = -32 + nextRand() * 36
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
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
        uSpread: { value: 1 },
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
  }, [gl, particleCount])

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
    if (!readyFiredRef.current) {
      readyFiredRef.current = true
      onReady?.()
    }

    const p = Math.min(Math.max(progressRef.current, 0), 1)
    const dt = Math.min(delta, 0.05)

    // Adapt framing cleanly for portrait phones vs landscape laptops
    const aspect = size.width / Math.max(size.height, 1)
    const fitScale = aspect < 0.85 ? Math.max(0.64, aspect * 1.15) : 1
    const targetFov = aspect < 0.85 ? 58 : 48
    if (Math.abs(camera.fov - targetFov) > 0.5) {
      camera.fov = targetFov
      camera.updateProjectionMatrix()
    }

    // Continuous unified timeline with zero abrupt mid-curve kinks
    const diveT = easeInOutCubic(Math.min(p / 0.66, 1))
    const burstT = p > 0.56 ? easeOutQuart(Math.min((p - 0.56) / 0.44, 1)) : 0
    const fadeOut = p > 0.68 ? 1 - Math.min((p - 0.68) / 0.32, 1) : 1

    // Frame-rate-independent pointer smoothing (desktop/pointer only)
    const smoothFactor = 1 - Math.exp(-8 * dt)
    pointerTiltRef.current.x += (state.pointer.x - pointerTiltRef.current.x) * smoothFactor
    pointerTiltRef.current.y += (state.pointer.y - pointerTiltRef.current.y) * smoothFactor

    // Pure analytical camera position (no competing lerp jitter)
    camera.position.z = 11.4 - diveT * 7.2 - burstT * 2.1
    camera.position.x = pointerTiltRef.current.x * 0.5 * fitScale
    camera.position.y = pointerTiltRef.current.y * 0.36 * fitScale
    camera.rotation.z = (1 - diveT) * -0.1 + pointerTiltRef.current.x * -0.03
    camera.lookAt(0, 0, -2.4)

    if (rigRef.current) {
      rigRef.current.rotation.y += dt * (0.45 + (1 - burstT) * 0.65)
    }

    if (coreGroupRef.current) {
      const coreScale = (0.44 + diveT * 0.72 + burstT * 6.0) * fitScale
      coreGroupRef.current.scale.setScalar(coreScale)
      coreGroupRef.current.position.z = -3.8 + diveT * 2.0 + burstT * 6.2
      coreGroupRef.current.rotation.y += dt * (1.2 + burstT * 2.0)
      coreGroupRef.current.rotation.x = 0.22 + pointerTiltRef.current.y * 0.16
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * (1.7 + burstT * 2.2)
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * (1.2 + burstT * 1.8)
    }

    if (shockwaveRef.current) {
      const waveScale = (0.2 + burstT * 11.0) * fitScale
      shockwaveRef.current.scale.setScalar(waveScale)
      shockwaveRef.current.material.opacity = burstT > 0.02 ? (1 - burstT) * 0.85 : 0
    }

    if (gatesGroupRef.current) {
      const children = gatesGroupRef.current.children
      const travel = diveT * 20 + burstT * 12
      const span = gateCount * 2.4
      for (let i = 0; i < children.length; i += 1) {
        const gate = children[i]
        const baseZ = -28 + i * 2.4
        const z = ((baseZ + travel + 30) % span) - 30
        gate.position.z = z
        gate.rotation.z = i * 0.16 + state.clock.elapsedTime * 0.16 * (i % 2 === 0 ? 1 : -1)
        gate.scale.setScalar((1 + burstT * 2.5) * fitScale)
        const zFade = Math.max(0, Math.min(1, (z + 30) / 14)) * (1 - Math.max(0, (z - 0.5) / 3.5))
        gate.material.opacity = zFade * fadeOut * (i % 4 === 0 ? 0.65 : 0.28)
      }
    }

    particleMat.uniforms.uWarpOffset.value = diveT * 26 + burstT * 14
    particleMat.uniforms.uBurst.value = burstT
    particleMat.uniforms.uOpacity.value = fadeOut
    particleMat.uniforms.uSpread.value = fitScale
  })

  const gateIndices = useMemo(() => Array.from({ length: gateCount }, (_, i) => i), [gateCount])

  return (
    <>
      <ambientLight intensity={0.45} color="#F4F5F0" />
      <directionalLight position={[4, 5, 6]} intensity={1.75} color="#F4F5F0" />
      <pointLight position={[0, 0, 2]} intensity={2.4} distance={18} color="#C6FF4D" />

      <points geometry={particleGeo} material={particleMat} />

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

      <mesh ref={shockwaveRef} geometry={shockwaveGeo} position={[0, 0, -1]}>
        <meshBasicMaterial color="#C6FF4D" transparent opacity={0} />
      </mesh>
    </>
  )
}

export default function EntranceSceneCanvas({ progressRef, isMobile, onReady }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop="always"
      camera={{ position: [0, 0, 11.4], fov: 48, near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', stencil: false }}
      className="h-full w-full"
    >
      <PortalWarpScene progressRef={progressRef} isMobile={isMobile} onReady={onReady} />
    </Canvas>
  )
}
