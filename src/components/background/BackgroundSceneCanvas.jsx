import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const GRID_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouseLocal;
  uniform float uVelocity;
  uniform float uHoverActive;

  varying vec2 vUv;
  varying float vCursorProximity;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gentle ambient architectural wave
    float ambientWave =
      sin(pos.x * 0.36 + uTime * 0.45) * cos(pos.y * 0.4 + uTime * 0.35) * 0.28 +
      sin((pos.x + pos.y) * 0.22 - uTime * 0.28) * 0.16;

    // Localized 3D cursor elevation dome + traveling ripple
    float dist = length(pos.xy - uMouseLocal);
    float proximity = exp(-(dist * dist) / 7.5) * uHoverActive;
    float ripple =
      sin(dist * 2.15 - uTime * 3.6) *
      exp(-dist * 0.32) *
      (0.18 + uVelocity * 0.42) *
      uHoverActive;
    float lift = proximity * (0.95 + uVelocity * 0.55);

    pos.z += ambientWave + lift + ripple;

    vCursorProximity = clamp(proximity + abs(ripple) * 0.45, 0.0, 1.0);
    vElevation = pos.z;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const GRID_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vCursorProximity;
  varying float vElevation;

  void main() {
    // Crisp anti-aliased quad grid lines
    vec2 gridCoord = vUv * vec2(52.0, 34.0);
    vec2 gridDeriv = fwidth(gridCoord);
    vec2 gridDist = abs(fract(gridCoord - 0.5) - 0.5) / max(gridDeriv, vec2(0.0001));
    float line = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

    // Subtle intersection ticks at grid nodes
    vec2 cellCenter = abs(fract(gridCoord + 0.5) - 0.5);
    float node = 1.0 - smoothstep(0.0, 0.075, length(cellCenter));

    // Radial vignette so the plane dissolves cleanly into #0B0D0C
    vec2 centered = (vUv - 0.5) * vec2(1.0, 1.08);
    float edgeFade = 1.0 - smoothstep(0.22, 0.56, length(centered));

    vec3 baseColor = vec3(0.19, 0.23, 0.20);
    vec3 midColor = vec3(0.36, 0.44, 0.38);
    vec3 signalColor = vec3(0.776, 1.0, 0.302); // #C6FF4D

    float waveTint = smoothstep(-0.2, 0.75, vElevation);
    vec3 color = mix(baseColor, midColor, waveTint * 0.55);
    color = mix(color, signalColor, clamp(vCursorProximity * 1.15, 0.0, 1.0));

    float lineAlpha = line * (0.24 + vCursorProximity * 0.58 + waveTint * 0.08);
    float nodeAlpha = node * (0.14 + vCursorProximity * 0.65);
    float alpha = (lineAlpha + nodeAlpha) * edgeFade;

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.85));
  }
`

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform vec3 uMouseWorld;
  uniform float uVelocity;
  uniform float uHoverActive;
  uniform float uPixelRatio;

  varying float vProximity;
  varying float vSeed;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;

    // Slow organic 3D drift
    pos.x += sin(uTime * 0.26 + aSeed * 6.2831) * 0.45;
    pos.y += cos(uTime * 0.22 + aSeed * 4.7123) * 0.35;
    pos.z += sin(uTime * 0.32 + aSeed * 9.4247) * 0.35;

    // Interactive cursor magnetic lift and gentle dispersion
    vec2 toCursor = pos.xy - uMouseWorld.xy;
    float dist = length(toCursor);
    float influence = exp(-(dist * dist) / 9.0) * uHoverActive;

    vec2 pushDir = dist > 0.001 ? normalize(toCursor) : vec2(0.0);
    pos.xy += pushDir * influence * (0.38 + uVelocity * 0.45);
    pos.z += influence * (1.15 + uVelocity * 0.6);

    vProximity = clamp(influence, 0.0, 1.0);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float perspectiveSize = (aSize + vProximity * 3.2) * (12.0 / max(-mvPosition.z, 2.5));
    gl_PointSize = clamp(perspectiveSize * uPixelRatio, 1.5, 16.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying float vProximity;
  varying float vSeed;

  void main() {
    // Crisp rotated-diamond technical particle silhouette (no generic circles)
    vec2 uv = gl_PointCoord - 0.5;
    float diamond = abs(uv.x) + abs(uv.y);
    if (diamond > 0.48) discard;

    float edge = 1.0 - smoothstep(0.32, 0.48, diamond);
    vec3 mutedTint = mix(vec3(0.42, 0.47, 0.44), vec3(0.95, 0.96, 0.94), step(0.84, vSeed));
    vec3 signalColor = vec3(0.776, 1.0, 0.302); // #C6FF4D

    vec3 color = mix(mutedTint, signalColor, smoothstep(0.08, 0.65, vProximity));
    float alpha = edge * (0.28 + vProximity * 0.68);

    gl_FragColor = vec4(color, alpha);
  }
`

function DepthWaveField({ pointerRef, scrollRef, reducedMotion }) {
  const { camera, gl } = useThree()
  const rigRef = useRef(null)
  const gridMeshRef = useRef(null)

  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const ndcPointer = useMemo(() => new THREE.Vector2(), [])
  const worldPlane = useMemo(() => new THREE.Plane(), [])
  const hitPoint = useMemo(() => new THREE.Vector3(), [])
  const localHit = useMemo(() => new THREE.Vector3(), [])
  const planeNormal = useMemo(() => new THREE.Vector3(), [])
  const planeCoplanar = useMemo(() => new THREE.Vector3(), [])
  const smoothedMouseWorld = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const smoothedMouseLocal = useMemo(() => new THREE.Vector2(0, 0), [])

  const gridGeometry = useMemo(() => new THREE.PlaneGeometry(34, 22, 76, 48), [])

  const gridMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uMouseLocal: { value: new THREE.Vector2(0, 0) },
          uVelocity: { value: 0 },
          uHoverActive: { value: 0 },
        },
        vertexShader: GRID_VERTEX_SHADER,
        fragmentShader: GRID_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [],
  )

  const { particleGeometry, particleMaterial } = useMemo(() => {
    const count = 520
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const sizes = new Float32Array(count)

    // Deterministic pseudo-random distribution for repeatable framing
    let seed = 1337
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (nextRand() - 0.5) * 28
      positions[i * 3 + 1] = (nextRand() - 0.5) * 16
      positions[i * 3 + 2] = -6.5 + nextRand() * 8.5
      seeds[i] = nextRand()
      sizes[i] = 1.6 + nextRand() * 2.4
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouseWorld: { value: new THREE.Vector3(0, 0, 0) },
        uVelocity: { value: 0 },
        uHoverActive: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    })

    return { particleGeometry: geometry, particleMaterial: material }
  }, [gl])

  useEffect(() => {
    return () => {
      gridGeometry.dispose()
      gridMaterial.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
    }
  }, [gridGeometry, gridMaterial, particleGeometry, particleMaterial])

  useFrame((state, delta) => {
    if (reducedMotion) return

    const clampedDelta = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime
    const p = pointerRef.current

    p.currentX = THREE.MathUtils.lerp(p.currentX, p.targetX, 0.085)
    p.currentY = THREE.MathUtils.lerp(p.currentY, p.targetY, 0.085)
    p.hoverMix = THREE.MathUtils.lerp(p.hoverMix, p.active ? 1 : 0.28, 0.05)
    p.velocity = THREE.MathUtils.lerp(p.velocity, 0, 0.07)

    const scrollRatio = Math.min(scrollRef.current / 2400, 1.5)

    // 3D perspective camera parallax tied to cursor & scroll
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, p.currentX * 1.15, 0.06)
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      1.85 + p.currentY * 0.68 - scrollRatio * 0.45,
      0.06,
    )
    camera.lookAt(p.currentX * 0.35, -0.35 + p.currentY * 0.2 - scrollRatio * 0.25, -1.5)

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        p.currentX * 0.085,
        0.05,
      )
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        -p.currentY * 0.055,
        0.05,
      )
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        scrollRatio * 0.35,
        0.06,
      )
    }

    // Project pointer accurately onto the tilted 3D grid plane
    if (gridMeshRef.current) {
      gridMeshRef.current.updateMatrixWorld()
      planeNormal.set(0, 0, 1).transformDirection(gridMeshRef.current.matrixWorld)
      planeCoplanar.setFromMatrixPosition(gridMeshRef.current.matrixWorld)
      worldPlane.setFromNormalAndCoplanarPoint(planeNormal, planeCoplanar)

      ndcPointer.set(p.currentX, p.currentY)
      raycaster.setFromCamera(ndcPointer, camera)

      if (raycaster.ray.intersectPlane(worldPlane, hitPoint)) {
        smoothedMouseWorld.lerp(hitPoint, 0.14)
        localHit.copy(hitPoint)
        gridMeshRef.current.worldToLocal(localHit)
        smoothedMouseLocal.x = THREE.MathUtils.lerp(smoothedMouseLocal.x, localHit.x, 0.14)
        smoothedMouseLocal.y = THREE.MathUtils.lerp(smoothedMouseLocal.y, localHit.y, 0.14)
      }
    }

    gridMaterial.uniforms.uTime.value = elapsed + clampedDelta * 0.01
    gridMaterial.uniforms.uMouseLocal.value.copy(smoothedMouseLocal)
    gridMaterial.uniforms.uVelocity.value = p.velocity
    gridMaterial.uniforms.uHoverActive.value = p.hoverMix

    particleMaterial.uniforms.uTime.value = elapsed
    particleMaterial.uniforms.uMouseWorld.value.copy(smoothedMouseWorld)
    particleMaterial.uniforms.uVelocity.value = p.velocity
    particleMaterial.uniforms.uHoverActive.value = p.hoverMix
  })

  return (
    <group ref={rigRef}>
      {/* Tilted 3D undulating wireframe wave plane */}
      <mesh
        ref={gridMeshRef}
        geometry={gridGeometry}
        material={gridMaterial}
        position={[0, -1.65, -2.2]}
        rotation={[-1.08, 0.06, 0.14]}
      />

      {/* Suspended 3D depth particles */}
      <points geometry={particleGeometry} material={particleMaterial} />
    </group>
  )
}

export default function BackgroundSceneCanvas({ reducedMotion }) {
  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    velocity: 0,
    active: false,
  })
  const scrollRef = useRef(0)

  useEffect(() => {
    const handlePointerMove = (event) => {
      const width = window.innerWidth || 1
      const height = window.innerHeight || 1
      const nextX = (event.clientX / width) * 2 - 1
      const nextY = -((event.clientY / height) * 2 - 1)

      const dx = nextX - pointerRef.current.targetX
      const dy = nextY - pointerRef.current.targetY
      const deltaMag = Math.min(Math.hypot(dx, dy) * 6.5, 1.5)

      pointerRef.current.targetX = nextX
      pointerRef.current.targetY = nextY
      pointerRef.current.velocity = Math.min(
        Math.max(pointerRef.current.velocity, deltaMag),
        1.5,
      )
      pointerRef.current.active = true
    }

    const handlePointerLeave = () => {
      pointerRef.current.active = false
    }

    const handleScroll = () => {
      scrollRef.current = window.scrollY || 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 1.85, 8.6], fov: 48, near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <DepthWaveField
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  )
}
