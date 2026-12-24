import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const CODE_BLOCKS = [
  [
    { text: '0x01A0  ', color: 'rgba(198, 255, 77, 0.78)' },
    { text: 'async function ', color: 'rgba(198, 255, 77, 0.92)' },
    { text: 'resolveContext', color: 'rgba(244, 245, 240, 0.9)' },
    { text: '(query: Vector) => {', color: 'rgba(165, 173, 166, 0.78)' },
  ],
  [
    { text: '        │  const ', color: 'rgba(130, 142, 134, 0.72)' },
    { text: 'chunks', color: 'rgba(244, 245, 240, 0.85)' },
    { text: ' = await ', color: 'rgba(198, 255, 77, 0.76)' },
    { text: 'rag.retrieve({ topK: 8, threshold: 0.84 });', color: 'rgba(165, 173, 166, 0.76)' },
  ],
  [
    { text: '0x01C4  │  ', color: 'rgba(110, 122, 114, 0.65)' },
    { text: 'return ', color: 'rgba(198, 255, 77, 0.88)' },
    { text: 'streamPipeline(chunks, { model: "gemini", lowLatency: true });', color: 'rgba(214, 222, 216, 0.82)' },
  ],
  [
    { text: '        └─ [SYS] ', color: 'rgba(198, 255, 77, 0.7)' },
    { text: 'embed_dim=1536  cos_sim=0.941  status=READY', color: 'rgba(155, 166, 158, 0.75)' },
  ],
  [
    { text: '0x0218  ', color: 'rgba(198, 255, 77, 0.78)' },
    { text: 'db.donors.aggregate', color: 'rgba(244, 245, 240, 0.88)' },
    { text: '([{ $geoNear: { near, maxDistance: 15000 } }]);', color: 'rgba(165, 173, 166, 0.75)' },
  ],
  [
    { text: '        ├─ ', color: 'rgba(110, 122, 114, 0.65)' },
    { text: 'if ', color: 'rgba(198, 255, 77, 0.88)' },
    { text: '(consentGranted) revealMaskedContact(session.token);', color: 'rgba(220, 228, 222, 0.8)' },
  ],
  [
    { text: '0x02A0  ', color: 'rgba(198, 255, 77, 0.78)' },
    { text: 'const ', color: 'rgba(198, 255, 77, 0.88)' },
    { text: 'router = createApp', color: 'rgba(244, 245, 240, 0.88)' },
    { text: '([ "/work", "/projects/:slug" ]);', color: 'rgba(165, 173, 166, 0.76)' },
  ],
  [
    { text: '        │  @app.post(', color: 'rgba(165, 173, 166, 0.75)' },
    { text: '"/api/consult"', color: 'rgba(198, 255, 77, 0.86)' },
    { text: ') async def analyze(media: UploadFile):', color: 'rgba(225, 232, 226, 0.84)' },
  ],
  [
    { text: '0x0310  └─ ', color: 'rgba(110, 122, 114, 0.65)' },
    { text: 'cleanup(temp_path)  // request-scoped ephemeral media', color: 'rgba(155, 166, 158, 0.74)' },
  ],
  [
    { text: '0x0358  ', color: 'rgba(198, 255, 77, 0.78)' },
    { text: '<IntelligenceCore ', color: 'rgba(244, 245, 240, 0.88)' },
    { text: 'nodes={3} orbit="synced" bulge="active" />', color: 'rgba(165, 173, 166, 0.76)' },
  ],
  [
    { text: '        ├─ ', color: 'rgba(110, 122, 114, 0.65)' },
    { text: 'MATCH ', color: 'rgba(198, 255, 77, 0.86)' },
    { text: '(agent:System)-[:ORCHESTRATES]->(tool:API) RETURN tool;', color: 'rgba(218, 226, 220, 0.8)' },
  ],
  [
    { text: '0x03E0  │  ', color: 'rgba(110, 122, 114, 0.65)' },
    { text: 'SELECT ', color: 'rgba(198, 255, 77, 0.85)' },
    { text: 'id, role, status FROM deployments WHERE state = \'LIVE\';', color: 'rgba(165, 173, 166, 0.75)' },
  ],
]

function createCodeStructureTexture() {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.clearRect(0, 0, size, size)

    // Subtle architectural structural lines & column dividers
    ctx.strokeStyle = 'rgba(72, 86, 76, 0.38)'
    ctx.lineWidth = 1
    for (let x = 0; x <= size; x += 256) {
      ctx.beginPath()
      ctx.moveTo(x + 0.5, 0)
      ctx.lineTo(x + 0.5, size)
      ctx.stroke()
    }
    for (let y = 0; y <= size; y += 128) {
      ctx.beginPath()
      ctx.moveTo(0, y + 0.5)
      ctx.lineTo(size, y + 0.5)
      ctx.stroke()
    }

    // Crisp corner bracket markers at structural intersections
    ctx.strokeStyle = 'rgba(198, 255, 77, 0.42)'
    ctx.lineWidth = 1.25
    for (let y = 0; y < size; y += 256) {
      for (let x = 0; x < size; x += 256) {
        ctx.beginPath()
        ctx.moveTo(x + 8, y + 18)
        ctx.lineTo(x + 8, y + 8)
        ctx.lineTo(x + 18, y + 8)
        ctx.stroke()
      }
    }

    // Code-like monospace lines tiled seamlessly across the canvas
    ctx.font = '500 13.5px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace'
    ctx.textBaseline = 'middle'

    const rowHeight = 32
    const rows = Math.floor(size / rowHeight)

    for (let r = 0; r < rows; r += 1) {
      const tokens = CODE_BLOCKS[r % CODE_BLOCKS.length]
      const y = r * rowHeight + rowHeight * 0.5
      let x = 18 + (r % 2 === 0 ? 0 : 12)

      // Repeat across width so long seams stay dense
      for (let pass = 0; pass < 2; pass += 1) {
        for (const token of tokens) {
          ctx.fillStyle = token.color
          ctx.fillText(token.text, x, y)
          x += ctx.measureText(token.text).width
        }
        x += 36
        if (x > size) break
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

const REVEAL_BULGE_VERTEX_SHADER = /* glsl */ `
  uniform vec2 uMouseLocal;
  uniform float uRadius;
  uniform float uBulgeHeight;
  uniform float uHoverActive;

  varying vec2 vUv;
  varying vec3 vBulgeNormal;
  varying float vReveal;
  varying float vDome;
  varying float vRadialT;
  varying vec2 vLensOffset;

  void main() {
    vUv = uv;
    vec3 pos = position;

    vec2 delta = pos.xy - uMouseLocal;
    float dist = length(delta);
    float t = clamp(dist / uRadius, 0.0, 1.0);

    // Smooth C1 convex dome curve (1.0 at cursor center, 0.0 outside radius)
    float c = cos(t * 1.5707963);
    float dome = c * c * uHoverActive;

    // Analytical slope of the dome for realistic 3D surface shading
    float dDomeDr = -(3.14159265 / uRadius) * c * sin(t * 1.5707963) * uHoverActive;
    vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);

    // Outward 3D Z bulge toward the viewer + convex radial push on the slopes
    pos.z += dome * uBulgeHeight;
    pos.xy += dir * dome * (1.0 - t) * 0.24;

    vec3 localNormal = normalize(vec3(-dir * dDomeDr * uBulgeHeight, 1.0));
    vBulgeNormal = normalize(normalMatrix * localNormal);

    vDome = dome;
    vRadialT = t;
    vReveal = smoothstep(1.0, 0.08, t) * uHoverActive;
    // Slight convex lens UV warp over the dome curvature
    vLensOffset = -dir * dome * (1.0 - t) * 0.018;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const REVEAL_BULGE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uCodeTex;
  uniform float uScroll;

  varying vec2 vUv;
  varying vec3 vBulgeNormal;
  varying float vReveal;
  varying float vDome;
  varying float vRadialT;
  varying vec2 vLensOffset;

  void main() {
    // Hidden outside cursor reveal radius
    if (vReveal < 0.005) discard;

    // Sample hidden code structure anchored underneath, curving over the outward bulge
    vec2 codeUv = vUv * vec2(4.4, 2.55) + vLensOffset - vec2(0.0, uScroll * 0.22);
    vec4 codeSample = texture2D(uCodeTex, codeUv);

    // Fine 3D wireframe lattice curving along the bulge
    vec2 gridCoord = vUv * vec2(84.0, 46.0) + vLensOffset * 18.0 - vec2(0.0, uScroll * 3.96);
    vec2 gridDeriv = fwidth(gridCoord);
    vec2 gridDist = abs(fract(gridCoord - 0.5) - 0.5) / max(gridDeriv, vec2(0.0001));
    float lattice = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

    // 3D directional + fresnel rim lighting across the convex dome slopes
    vec3 normal = normalize(vBulgeNormal);
    vec3 keyDir = normalize(vec3(0.42, 0.58, 1.0));
    float diffuse = max(dot(normal, keyDir), 0.0);
    float rim = pow(1.0 - max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 2.1);

    // Keep base dark rather than glowing: let code glyphs + 3D rim define the outward bulge
    vec3 latticeColor = mix(vec3(0.20, 0.25, 0.22), vec3(0.776, 1.0, 0.302), rim * 0.85 + vDome * 0.22);
    vec3 codeColor = codeSample.rgb * (0.72 + diffuse * 0.45 + vDome * 0.25);

    float codeMask = codeSample.a * 0.88;
    float latticeMask = lattice * (0.14 + rim * 0.5);
    float rimEdge = rim * 0.16 * smoothstep(0.95, 0.2, vRadialT);

    vec3 finalColor = mix(latticeColor, codeColor, clamp(codeSample.a * 1.15, 0.0, 1.0));
    finalColor += vec3(0.776, 1.0, 0.302) * rimEdge;

    float alpha = (codeMask + latticeMask + rimEdge) * vReveal;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 0.84));
  }
`

function BulgingCodeField({ pointerRef, scrollRef, reducedMotion }) {
  const { camera } = useThree()
  const meshRef = useRef(null)

  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const ndcPointer = useMemo(() => new THREE.Vector2(), [])
  const worldPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), [])
  const hitPoint = useMemo(() => new THREE.Vector3(), [])
  const localHit = useMemo(() => new THREE.Vector3(), [])
  const smoothedMouseLocal = useMemo(() => new THREE.Vector2(0, 0), [])

  const codeTexture = useMemo(() => createCodeStructureTexture(), [])
  const planeGeometry = useMemo(() => new THREE.PlaneGeometry(24, 13.5, 128, 72), [])

  const planeMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uScroll: { value: 0 },
          uCodeTex: { value: codeTexture },
          uMouseLocal: { value: new THREE.Vector2(0, 0) },
          uRadius: { value: 2.35 },
          uBulgeHeight: { value: 1.65 },
          uHoverActive: { value: 0 },
        },
        vertexShader: REVEAL_BULGE_VERTEX_SHADER,
        fragmentShader: REVEAL_BULGE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
      }),
    [codeTexture],
  )

  useEffect(() => {
    return () => {
      planeGeometry.dispose()
      planeMaterial.dispose()
      codeTexture.dispose()
    }
  }, [planeGeometry, planeMaterial, codeTexture])

  useFrame(() => {
    if (reducedMotion) return

    const p = pointerRef.current

    p.currentX = THREE.MathUtils.lerp(p.currentX, p.targetX, 0.14)
    p.currentY = THREE.MathUtils.lerp(p.currentY, p.targetY, 0.14)
    p.hoverMix = THREE.MathUtils.lerp(p.hoverMix, p.active ? 1 : 0, 0.1)

    const scrollShift = Math.min(scrollRef.current / 2200, 2.0)

    // Subtle 3D camera parallax so moving reveals the side profile of the outward bulge
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, p.currentX * 0.55, 0.08)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, p.currentY * 0.36, 0.08)
    camera.lookAt(0, 0, 0)

    if (meshRef.current) {
      meshRef.current.updateMatrixWorld()

      ndcPointer.set(p.currentX, p.currentY)
      raycaster.setFromCamera(ndcPointer, camera)

      if (raycaster.ray.intersectPlane(worldPlane, hitPoint)) {
        localHit.copy(hitPoint)
        meshRef.current.worldToLocal(localHit)
        if (!p.snappedLocal) {
          smoothedMouseLocal.set(localHit.x, localHit.y)
          p.snappedLocal = true
        } else {
          smoothedMouseLocal.x = THREE.MathUtils.lerp(smoothedMouseLocal.x, localHit.x, 0.28)
          smoothedMouseLocal.y = THREE.MathUtils.lerp(smoothedMouseLocal.y, localHit.y, 0.28)
        }
      }
    }

    planeMaterial.uniforms.uScroll.value = THREE.MathUtils.lerp(
      planeMaterial.uniforms.uScroll.value,
      scrollShift,
      0.1,
    )
    planeMaterial.uniforms.uMouseLocal.value.copy(smoothedMouseLocal)
    planeMaterial.uniforms.uHoverActive.value = p.hoverMix
  })

  return (
    <mesh
      ref={meshRef}
      geometry={planeGeometry}
      material={planeMaterial}
      position={[0, 0, 0]}
    />
  )
}

export default function BackgroundSceneCanvas({ reducedMotion }) {
  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    hoverMix: 0,
    active: false,
    initialized: false,
    snappedLocal: false,
  })
  const scrollRef = useRef(0)

  useEffect(() => {
    const handlePointerMove = (event) => {
      const width = window.innerWidth || 1
      const height = window.innerHeight || 1
      const nx = (event.clientX / width) * 2 - 1
      const ny = -((event.clientY / height) * 2 - 1)
      pointerRef.current.targetX = nx
      pointerRef.current.targetY = ny
      if (!pointerRef.current.initialized) {
        pointerRef.current.currentX = nx
        pointerRef.current.currentY = ny
        pointerRef.current.initialized = true
        pointerRef.current.snappedLocal = false
      }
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
      camera={{ position: [0, 0, 8.2], fov: 44, near: 0.1, far: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <BulgingCodeField
        pointerRef={pointerRef}
        scrollRef={scrollRef}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  )
}
