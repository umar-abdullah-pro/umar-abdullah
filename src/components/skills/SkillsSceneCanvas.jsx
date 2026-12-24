import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createTechTokenTexture } from '@/components/skills/techTextures'

const SHAPES = ['circle', 'circle', 'circle', 'hex', 'oct']
const SIZE_TIERS = [0.74, 0.88, 1.02, 1.14, 0.82, 0.96]

function TechTokenBody({
  item,
  shape,
  radius,
  highlighted,
  dimmed,
  meshRef,
  onHover,
  onPop,
}) {
  const texture = useMemo(
    () => createTechTokenTexture(item.name, item.category, highlighted),
    [item.name, item.category, highlighted],
  )

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  const segments = shape === 'hex' ? 6 : shape === 'oct' ? 8 : 40
  const thickness = 0.28

  const rimColor = highlighted ? '#C6FF4D' : dimmed ? '#1E2420' : '#2E3832'
  const emissiveColor = highlighted ? '#C6FF4D' : '#000000'

  return (
    <group
      ref={meshRef}
      position={[0, 14, 0]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(item.index, true)
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        onHover(item.index, false)
      }}
      onClick={(e) => {
        e.stopPropagation()
        onPop(item.index)
      }}
    >
      {/* Extruded 3D puck chassis */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius, radius, thickness, segments]} />
        <meshStandardMaterial
          color={rimColor}
          roughness={0.34}
          metalness={0.68}
          emissive={emissiveColor}
          emissiveIntensity={highlighted ? 0.28 : 0}
        />
      </mesh>

      {/* Front printed emblem & name disc */}
      <mesh position={[0, 0, thickness * 0.5 + 0.004]}>
        <circleGeometry args={[radius * 0.96, segments]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.42}
          metalness={0.22}
          opacity={dimmed ? 0.4 : 1}
          transparent={dimmed}
        />
      </mesh>

      {/* Back printed emblem & name disc */}
      <mesh position={[0, 0, -(thickness * 0.5 + 0.004)]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[radius * 0.96, segments]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.42}
          metalness={0.22}
          opacity={dimmed ? 0.4 : 1}
          transparent={dimmed}
        />
      </mesh>
    </group>
  )
}

function FallingTechPhysics({
  items,
  activeCategory,
  dropSeed,
  hasEntered,
  isVisible,
}) {
  const { viewport } = useThree()
  const viewportRef = useRef(viewport)
  viewportRef.current = viewport

  const meshRefs = useRef([])
  const bodiesRef = useRef([])
  const hoveredIdxRef = useRef(-1)
  const prevPointerRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, ready: false })
  const prevCategoryRef = useRef(activeCategory)

  // Deterministic varied token sizes and subtle shape mix
  const tokenSpecs = useMemo(
    () =>
      items.map((item, idx) => {
        const tierRadius = SIZE_TIERS[(idx * 5 + item.name.length) % SIZE_TIERS.length]
        const minForLabel = item.name.length >= 10 ? 0.92 : 0.74
        const radius = Math.max(tierRadius, minForLabel)
        return {
          ...item,
          index: idx,
          radius,
          mass: radius * radius,
          shape: SHAPES[idx % SHAPES.length],
        }
      }),
    [items],
  )

  // Spawn or re-drop all tokens above the top edge inside a tight central basin
  useEffect(() => {
    const vp = viewportRef.current
    const stackHalfW = Math.min(Math.max(vp.width * 0.4, 3.0), 5.6)
    const topStart = vp.height * 0.5 + 1.3

    bodiesRef.current = tokenSpecs.map((spec, idx) => {
      const cols = 5
      const col = idx % cols
      const row = Math.floor(idx / cols)
      const jitterX = Math.sin(idx * 3.7 + dropSeed * 1.9) * 0.35
      const lane = ((col - (cols - 1) * 0.5) / ((cols - 1) * 0.5)) * (stackHalfW * 0.74)
      const clampedX = Math.max(
        -stackHalfW + spec.radius,
        Math.min(stackHalfW - spec.radius, lane + jitterX),
      )

      return {
        x: clampedX,
        y: topStart + row * 2.15 + (idx % 3) * 0.38,
        z: ((idx % 3) - 1) * 0.05,
        vx: Math.cos(idx * 2.3 + dropSeed) * 0.14,
        vy: -(1.4 + (idx % 3) * 0.35),
        rz: Math.sin(idx * 1.7) * 0.25,
        rx: 0,
        ry: 0,
        vrz: Math.sin(idx * 2.9) * 0.75,
        radius: spec.radius,
        mass: spec.mass,
        scale: 1,
      }
    })

    bodiesRef.current.forEach((b, i) => {
      const mesh = meshRefs.current[i]
      if (mesh) {
        mesh.position.set(b.x, b.y, b.z)
        mesh.rotation.set(b.rx, b.ry, b.rz)
      }
    })
  }, [tokenSpecs, dropSeed])

  // Gentle upward pop on matching tokens when switching categories
  useEffect(() => {
    if (prevCategoryRef.current === activeCategory) return
    prevCategoryRef.current = activeCategory
    if (!hasEntered || activeCategory === 'All') return

    bodiesRef.current.forEach((b, idx) => {
      if (tokenSpecs[idx]?.categories.includes(activeCategory)) {
        b.vy = Math.max(b.vy, 5.2 + (idx % 3) * 0.65)
        b.vx += (idx % 2 === 0 ? 1 : -1) * 0.35
      }
    })
  }, [activeCategory, hasEntered, tokenSpecs])

  const handleHover = (idx, entering) => {
    hoveredIdxRef.current = entering ? idx : hoveredIdxRef.current === idx ? -1 : hoveredIdxRef.current
  }

  const handlePop = (idx) => {
    const b = bodiesRef.current[idx]
    if (!b) return
    b.vy = 8.4
    b.vx += (Math.random() - 0.5) * 2.6
    b.vrz += (Math.random() - 0.5) * 4.5
  }

  useFrame((state, delta) => {
    if (!hasEntered || !isVisible) return

    const bodies = bodiesRef.current
    if (!bodies.length) return

    const dt = Math.min(delta, 0.035)
    const subSteps = 5
    const subDt = dt / subSteps

    const halfW = viewport.width * 0.5
    const halfH = viewport.height * 0.5
    const floorY = -halfH + 0.14
    // Keep the pile gathered inside a tight central zone rather than spreading to far edges
    const wallHalfW = Math.min(halfW - 0.15, 5.85)

    // Pointer position & sweep velocity in 3D world space
    const mx = state.pointer.x * halfW
    const my = state.pointer.y * halfH
    const prevPtr = prevPointerRef.current
    if (!prevPtr.ready) {
      prevPtr.x = mx
      prevPtr.y = my
      prevPtr.ready = true
    }
    const rawVx = (mx - prevPtr.x) / Math.max(dt, 0.008)
    const rawVy = (my - prevPtr.y) / Math.max(dt, 0.008)
    prevPtr.vx = THREE.MathUtils.lerp(prevPtr.vx, Math.max(-16, Math.min(16, rawVx)), 0.35)
    prevPtr.vy = THREE.MathUtils.lerp(prevPtr.vy, Math.max(-16, Math.min(16, rawVy)), 0.35)
    prevPtr.x = mx
    prevPtr.y = my

    const pointerSpeed = Math.hypot(prevPtr.vx, prevPtr.vy)

    for (let step = 0; step < subSteps; step += 1) {
      // 1. Gravity, pointer scatter, heavy floor friction & tight stacking walls
      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i]
        b.vy -= 16.5 * subDt

        const dx = b.x - mx
        const dy = b.y - my
        const dist = Math.hypot(dx, dy)
        const pushRadius = b.radius + 0.9

        if (dist < pushRadius && dist > 0.001 && pointerSpeed > 0.45) {
          const strength = (1 - dist / pushRadius) * Math.min(pointerSpeed * 1.1, 14)
          const nx = dx / dist
          const ny = dy / dist
          b.vx += (nx * strength * 0.5 + prevPtr.vx * 0.24) * subDt * 8
          b.vy += (ny * strength * 0.55 + prevPtr.vy * 0.24 + 1.8) * subDt * 8
          b.vrz += -nx * 1.8 * subDt * 4
        }

        b.vx *= 0.986
        b.vy *= 0.995
        b.vrz *= 0.96

        b.x += b.vx * subDt
        b.y += b.vy * subDt
        b.rz += b.vrz * subDt

        // Floor contact with strong friction so settled tokens don't roll apart
        if (b.y - b.radius < floorY) {
          b.y = floorY + b.radius
          if (b.vy < 0) {
            b.vy = Math.abs(b.vy) > 0.9 ? -b.vy * 0.2 : 0
          }
          b.vx *= 0.72
          if (Math.abs(b.vx) < 0.08) b.vx = 0
          b.vrz = -b.vx * 0.35
        }

        // Stacking zone bounds
        if (b.x - b.radius < -wallHalfW) {
          b.x = -wallHalfW + b.radius
          if (b.vx < 0) b.vx = -b.vx * 0.25
        } else if (b.x + b.radius > wallHalfW) {
          b.x = wallHalfW - b.radius
          if (b.vx > 0) b.vx = -b.vx * 0.25
        }
      }

      // 2. Pairwise rigid stacking & high tangential friction so stacks hold in place
      for (let i = 0; i < bodies.length; i += 1) {
        for (let j = i + 1; j < bodies.length; j += 1) {
          const a = bodies[i]
          const b = bodies[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy)
          const minDist = a.radius + b.radius + 0.03

          if (dist < minDist) {
            const nx = dist > 0.0001 ? dx / dist : 0
            const ny = dist > 0.0001 ? dy / dist : 1
            const overlap = minDist - dist

            const invMassA = 1 / a.mass
            const invMassB = 1 / b.mass
            const totalInvMass = invMassA + invMassB

            a.x -= nx * overlap * (invMassA / totalInvMass) * 0.9
            a.y -= ny * overlap * (invMassA / totalInvMass) * 0.9
            b.x += nx * overlap * (invMassB / totalInvMass) * 0.9
            b.y += ny * overlap * (invMassB / totalInvMass) * 0.9

            const rvx = b.vx - a.vx
            const rvy = b.vy - a.vy
            const velAlongNormal = rvx * nx + rvy * ny

            if (velAlongNormal < 0) {
              const restitution = Math.abs(velAlongNormal) > 1.0 ? 0.18 : 0.0
              const jImpulse = (-(1 + restitution) * velAlongNormal) / totalInvMass
              const ix = jImpulse * nx
              const iy = jImpulse * ny

              a.vx -= ix * invMassA
              a.vy -= iy * invMassA
              b.vx += ix * invMassB
              b.vy += iy * invMassB

              // Strong tangential friction keeps stacked tokens from sliding sideways
              const tx = -ny
              const ty = nx
              const vt = rvx * tx + rvy * ty
              const jTangent = (-vt * 0.55) / totalInvMass
              a.vx -= tx * jTangent * invMassA
              a.vy -= ty * jTangent * invMassA
              b.vx += tx * jTangent * invMassB
              b.vy += ty * jTangent * invMassB
            }
          }
        }
      }
    }

    // Sync React Three Fiber meshes
    for (let i = 0; i < bodies.length; i += 1) {
      const b = bodies[i]
      const mesh = meshRefs.current[i]
      if (!mesh) continue

      const isHovered = hoveredIdxRef.current === i
      b.scale = THREE.MathUtils.lerp(b.scale, isHovered ? 1.08 : 1, 0.14)
      b.rx = THREE.MathUtils.lerp(
        b.rx,
        isHovered ? -state.pointer.y * 0.2 : Math.max(-0.14, Math.min(0.14, -b.vy * 0.015)),
        0.1,
      )
      b.ry = THREE.MathUtils.lerp(
        b.ry,
        isHovered ? state.pointer.x * 0.24 : Math.max(-0.16, Math.min(0.16, b.vx * 0.03)),
        0.1,
      )

      const speed = Math.hypot(b.vx, b.vy)
      if (speed < 0.25) {
        b.rz = THREE.MathUtils.lerp(b.rz, Math.sin(i * 1.4) * 0.12, 0.06)
      }

      mesh.position.set(b.x, b.y, b.z + (isHovered ? 0.3 : 0))
      mesh.rotation.set(b.rx, b.ry, b.rz)
      mesh.scale.setScalar(b.scale)
    }
  })

  return (
    <>
      <ambientLight intensity={0.65} color="#F4F5F0" />
      <directionalLight position={[5, 8, 8]} intensity={1.75} color="#F4F5F0" />
      <directionalLight position={[-6, -3, 4]} intensity={0.65} color="#9FB5A4" />
      <pointLight position={[0, 3.5, 4]} intensity={1.5} distance={16} color="#C6FF4D" />

      {tokenSpecs.map((spec, idx) => {
        const isAll = activeCategory === 'All'
        const matchesCategory = isAll || spec.categories.includes(activeCategory)
        return (
          <TechTokenBody
            key={spec.name}
            item={spec}
            shape={spec.shape}
            radius={spec.radius}
            highlighted={!isAll && matchesCategory}
            dimmed={!isAll && !matchesCategory}
            meshRef={(el) => {
              meshRefs.current[idx] = el
            }}
            onHover={handleHover}
            onPop={handlePop}
          />
        )
      })}
    </>
  )
}

export default function SkillsSceneCanvas({
  items,
  activeCategory,
  dropSeed,
  hasEntered,
  isVisible,
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isVisible && hasEntered ? 'always' : 'demand'}
      camera={{ position: [0, 0, 9.8], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <FallingTechPhysics
        items={items}
        activeCategory={activeCategory}
        dropSeed={dropSeed}
        hasEntered={hasEntered}
        isVisible={isVisible}
      />
    </Canvas>
  )
}
