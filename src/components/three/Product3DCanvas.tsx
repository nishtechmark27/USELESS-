import React, { useEffect, useId, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Product3DMesh } from './ProductMeshes'
import { useWebGLSupport } from './useWebGLSupport'
import { DEFAULT_SCROLL_3D_STATE, type Scroll3DState } from './scroll3DTypes'
import type { MotionSignature } from '../../types'
import { Grid3x3, Layers, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'

export type RenderShaderMode = 'studio' | 'wireframe' | 'blueprint'

interface SceneRigProps {
  slug: string
  motionSignature?: MotionSignature
  scrollStateRef?: React.MutableRefObject<Scroll3DState>
  manualExplode: number
  manualZoomOffset: number
  autoSpin: boolean
  dark: boolean
  renderMode?: RenderShaderMode
  cameraPreset?: [number, number, number]
  compact?: boolean
}

const SceneRig: React.FC<SceneRigProps> = ({
  slug,
  motionSignature = 'monolith-drop',
  scrollStateRef,
  manualExplode,
  manualZoomOffset,
  autoSpin,
  dark,
  renderMode = 'studio',
  cameraPreset,
  compact = false
}) => {
  const groupRef = useRef<THREE.Group | null>(null)
  const [liveExplode, setLiveExplode] = useState(0)
  const lastExplodeRef = useRef(0)

  // Toggle clean wireframe / blueprint shading directly on actual 3D meshes
  useEffect(() => {
    const root = groupRef.current
    if (!root) return

    const saved = new Map<
      THREE.Material,
      { wireframe: boolean; color?: number; emissive?: number; emissiveIntensity?: number }
    >()

    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material]
      materials.forEach((mat) => {
        if (!mat || !('wireframe' in mat)) return
        const stdMat = mat as THREE.MeshStandardMaterial
        if (!saved.has(mat)) {
          saved.set(mat, {
            wireframe: Boolean(stdMat.wireframe),
            color: stdMat.color ? stdMat.color.getHex() : undefined,
            emissive: stdMat.emissive ? stdMat.emissive.getHex() : undefined,
            emissiveIntensity: stdMat.emissiveIntensity
          })
        }

        if (renderMode === 'wireframe') {
          stdMat.wireframe = true
        } else if (renderMode === 'blueprint') {
          stdMat.wireframe = true
          if (stdMat.color) stdMat.color.setHex(0xb6f33a)
          if (stdMat.emissive) {
            stdMat.emissive.setHex(0xb6f33a)
            stdMat.emissiveIntensity = 0.28
          }
        } else {
          const orig = saved.get(mat)
          if (orig) {
            stdMat.wireframe = orig.wireframe
            if (orig.color !== undefined && stdMat.color) stdMat.color.setHex(orig.color)
            if (orig.emissive !== undefined && stdMat.emissive) stdMat.emissive.setHex(orig.emissive)
            if (orig.emissiveIntensity !== undefined) stdMat.emissiveIntensity = orig.emissiveIntensity
          }
        }
      })
    })

    return () => {
      saved.forEach((orig, mat) => {
        const stdMat = mat as THREE.MeshStandardMaterial
        stdMat.wireframe = orig.wireframe
        if (orig.color !== undefined && stdMat.color) stdMat.color.setHex(orig.color)
        if (orig.emissive !== undefined && stdMat.emissive) stdMat.emissive.setHex(orig.emissive)
        if (orig.emissiveIntensity !== undefined) stdMat.emissiveIntensity = orig.emissiveIntensity
      })
    }
  }, [renderMode, slug])

  useFrame((state, delta) => {
    const target = scrollStateRef?.current || DEFAULT_SCROLL_3D_STATE
    const t = state.clock.getElapsedTime()

    const baseCamX = cameraPreset ? cameraPreset[0] : 0
    const baseCamY = cameraPreset ? cameraPreset[1] : 0.35
    const baseCamZ = cameraPreset ? cameraPreset[2] : target.cameraZ

    const targetCamZ = THREE.MathUtils.clamp(baseCamZ + manualZoomOffset, 2.5, 7.8)
    const targetCamX = baseCamX + state.pointer.x * 0.32
    const targetCamY = baseCamY + state.pointer.y * 0.22

    state.camera.position.set(
      THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.065),
      THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.065),
      THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.08)
    )

    if (groupRef.current) {
      let sigRotX = 0
      // Gentle gallery showcase motion keeping the sculptural hero side facing viewer;
      // continuous spin only on 360-symmetric signatures
      let sigRotY = autoSpin ? Math.sin(t * 0.45) * 0.28 : 0
      let sigRotZ = 0
      let sigPosY = Math.sin(t * 1.4) * 0.035

      switch (motionSignature) {
        case 'orbital-spin':
          sigRotY = autoSpin ? t * 0.28 : 0
          sigRotZ = Math.sin(t * 0.9) * 0.04
          break
        case 'buoyant-float':
          sigPosY = Math.sin(t * 1.7) * 0.08
          sigRotX = Math.cos(t * 1.0) * 0.05
          break
        case 'pendulum-sway':
          sigRotZ = Math.sin(t * 1.2) * 0.08
          sigRotY = autoSpin ? Math.sin(t * 0.55) * 0.26 : 0
          break
        case 'gyro-sweep':
          sigRotX = Math.sin(t * 1.1) * 0.08
          sigRotY = autoSpin ? Math.sin(t * 0.6) * 0.32 : 0
          break
        case 'tactile-snap':
          sigPosY = Math.pow(Math.abs(Math.sin(t * 1.5)), 3) * 0.07
          sigRotY = autoSpin ? Math.sin(t * 0.5) * 0.22 : 0
          break
        case 'monolith-drop':
        default:
          sigPosY = Math.sin(t * 1.15) * 0.03
          break
      }

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        target.rotX + sigRotX + state.pointer.y * 0.1,
        0.08
      )
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        target.rotY + sigRotY + state.pointer.x * 0.16,
        0.08
      )
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        target.rotZ + sigRotZ,
        0.08
      )

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, target.posX, 0.08)
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        target.posY + sigPosY,
        0.08
      )
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, target.posZ, 0.08)

      const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, target.scale, 0.08)
      groupRef.current.scale.setScalar(nextScale)
    }

    const desiredExplode = THREE.MathUtils.clamp(Math.max(target.explode, manualExplode), 0, 1)
    const smoothed = THREE.MathUtils.lerp(lastExplodeRef.current, desiredExplode, Math.min(1, delta * 8))
    if (Math.abs(smoothed - lastExplodeRef.current) > 0.01) {
      lastExplodeRef.current = smoothed
      setLiveExplode(smoothed)
    }
  })

  return (
    <>
      <ambientLight intensity={dark ? 0.36 : 0.52} />
      <spotLight
        position={[4.2, 6.8, 5.2]}
        angle={0.44}
        penumbra={0.82}
        intensity={dark ? 2.6 : 2.1}
        color="#FFFDF8"
        castShadow={!compact}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.5, 3.2, 2.8]} intensity={1.1} color="#F2F6FF" />
      <directionalLight position={[1.5, -2.5, -4.2]} intensity={0.7} color="#FFF4DF" />

      <Environment resolution={compact ? 128 : 512}>
        <group rotation={[-Math.PI / 3.2, 0.15, 0]}>
          {/* Main Gallery Skylight Diffuser */}
          <Lightformer
            form="rect"
            intensity={3.0}
            position={[0, 6, -1]}
            scale={[10, 6, 1]}
            color="#FFFFFF"
          />
          {/* Razor Specular Strip Softbox for Chrome & Glass Fluting */}
          <Lightformer
            form="rect"
            intensity={4.2}
            position={[3.8, 2.2, 3.5]}
            rotation={[0, -Math.PI / 3, 0]}
            scale={[0.85, 11, 1]}
            color="#FFFFFF"
          />
          {/* Warm Daylight Side Fill */}
          <Lightformer
            form="rect"
            intensity={2.0}
            position={[-5.2, 1.5, 2.5]}
            scale={[6, 5, 1]}
            color="#FAF3E4"
          />
          {/* Ground Floor Bounce */}
          <Lightformer
            form="rect"
            intensity={0.95}
            position={[0, -4.5, 1]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[12, 12, 1]}
            color={dark ? '#2A2C30' : '#EAE5D7'}
          />
        </group>
      </Environment>

      <group ref={groupRef}>
        <Product3DMesh slug={slug} explode={liveExplode} />
      </group>

      {!compact && (
        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={dark ? 0.65 : 0.44}
          scale={6.8}
          blur={1.85}
          far={4.2}
          resolution={512}
        />
      )}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI * 0.16}
        maxPolarAngle={Math.PI * 0.84}
        dampingFactor={0.07}
        rotateSpeed={0.7}
      />
    </>
  )
}

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(): void {
    // Graceful architectural wireframe fallback triggered cleanly if context creation fails
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

const WireframeStandbyPlate: React.FC<{
  productName: string
  dark: boolean
  className: string
  label?: string
}> = ({ productName, dark, className, label = '3D WEBGL STANDBY' }) => (
  <div
    className={`relative flex flex-col items-center justify-center overflow-hidden border p-6 text-center ${
      dark
        ? 'border-[#F4F1E8]/20 bg-[#121212] text-[#F4F1E8]'
        : 'border-[#171717]/20 bg-[#EAE5D7] text-[#171717]'
    } ${className}`}
  >
    <svg
      viewBox="0 0 120 120"
      className={`h-24 w-24 ${dark ? 'stroke-[#B6F33A]/70' : 'stroke-[#171717]/60'}`}
      fill="none"
      strokeWidth="1.3"
    >
      <polygon points="60,12 104,36 104,84 60,108 16,84 16,36" />
      <line x1="60" y1="12" x2="60" y2="60" />
      <line x1="60" y1="60" x2="104" y2="36" />
      <line x1="60" y1="60" x2="16" y2="36" />
      <line x1="60" y1="60" x2="60" y2="108" />
    </svg>
    <p className="mt-2 font-editorial text-sm italic">{productName}</p>
    <p className="mt-1 font-ui text-[9px] tracking-[0.18em] uppercase opacity-70">{label}</p>
  </div>
)

interface Product3DCanvasProps {
  slug: string
  productName: string
  fallbackImage?: string
  motionSignature?: MotionSignature
  scrollStateRef?: React.MutableRefObject<Scroll3DState>
  dark?: boolean
  showHud?: boolean
  showWireframeToggle?: boolean
  autoSpin?: boolean
  viewportGated?: boolean
  renderMode?: RenderShaderMode
  cameraPreset?: [number, number, number]
  className?: string
}

export const Product3DCanvas: React.FC<Product3DCanvasProps> = ({
  slug,
  productName,
  motionSignature = 'monolith-drop',
  scrollStateRef,
  dark = true,
  showHud = true,
  showWireframeToggle = true,
  autoSpin = true,
  viewportGated = false,
  renderMode: externalRenderMode,
  cameraPreset,
  className = 'h-[420px] sm:h-[520px]'
}) => {
  const webglSupported = useWebGLSupport()
  const hostRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(!viewportGated)
  const [manualExplode, setManualExplode] = useState(0)
  const [zoomOffset, setZoomOffset] = useState(0)
  const [internalMode, setInternalMode] = useState<RenderShaderMode>('studio')
  const [resetKey, setResetKey] = useState(0)
  const [prevSlug, setPrevSlug] = useState(slug)

  useEffect(() => {
    if (!viewportGated) return
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { rootMargin: '20px 0px', threshold: 0.02 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [viewportGated])

  const shouldRenderCanvas = !viewportGated || inView

  if (slug !== prevSlug) {
    setPrevSlug(slug)
    setManualExplode(0)
    setZoomOffset(0)
    setInternalMode('studio')
  }

  const activeRenderMode = externalRenderMode || internalMode
  const fallbackNode = <WireframeStandbyPlate productName={productName} dark={dark} className={className} />

  if (!webglSupported) return fallbackNode

  return (
    <WebGLErrorBoundary fallback={fallbackNode}>
      <div
        ref={hostRef}
        className={`relative w-full overflow-hidden select-none ${className}`}
        aria-label={`Interactive 3D model of ${productName}. Drag to rotate.`}
      >
        {shouldRenderCanvas ? (
          <Canvas
            key={resetKey}
            shadows
            dpr={[1, 2]}
            camera={{ position: cameraPreset || [0, 0.35, 5.2], fov: 38 }}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08
            }}
            className="h-full w-full cursor-grab active:cursor-grabbing touch-pan-y"
          >
            <SceneRig
              slug={slug}
              motionSignature={motionSignature}
              scrollStateRef={scrollStateRef}
              manualExplode={manualExplode}
              manualZoomOffset={zoomOffset}
              autoSpin={autoSpin}
              dark={dark}
              renderMode={activeRenderMode}
              cameraPreset={cameraPreset}
            />
          </Canvas>
        ) : (
          fallbackNode
        )}

        {showHud && (
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`px-2.5 py-1 font-ui text-[10px] tracking-[0.14em] uppercase backdrop-blur-sm ${
                dark
                  ? 'bg-[#171717]/80 text-[#B8B6AF] border border-[#F4F1E8]/15'
                  : 'bg-[#F4F1E8]/85 text-[#171717] border border-[#171717]/15'
              }`}
            >
              {activeRenderMode === 'studio' ? '3D WEBGL • DRAG TO ORBIT' : 'CAD WIREFRAME • 3D'}
            </span>

            <div className="pointer-events-auto flex items-center gap-1.5">
              {showWireframeToggle && !externalRenderMode && (
                <button
                  type="button"
                  onClick={() =>
                    setInternalMode((m) => (m === 'studio' ? 'blueprint' : 'studio'))
                  }
                  aria-pressed={activeRenderMode !== 'studio'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 font-ui text-[10px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                    activeRenderMode !== 'studio'
                      ? 'border-[#171717] bg-[#B6F33A] text-[#171717] font-semibold'
                      : dark
                        ? 'border-[#F4F1E8]/25 bg-[#171717]/85 text-[#F4F1E8] hover:border-[#B6F33A]'
                        : 'border-[#171717]/25 bg-[#FAF8F2]/90 text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  <Grid3x3 className="h-3 w-3" />
                  <span>{activeRenderMode !== 'studio' ? 'Studio' : 'Wire'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setManualExplode((e) => (e > 0.5 ? 0 : 1))}
                aria-pressed={manualExplode > 0.5}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-ui text-[10px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  manualExplode > 0.5
                    ? 'border-[#171717] bg-[#B6F33A] text-[#171717] font-semibold'
                    : dark
                      ? 'border-[#F4F1E8]/25 bg-[#171717]/85 text-[#F4F1E8] hover:border-[#B6F33A]'
                      : 'border-[#171717]/25 bg-[#FAF8F2]/90 text-[#171717] hover:border-[#171717]'
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>{manualExplode > 0.5 ? 'Assemble' : 'Explode'}</span>
              </button>

              <button
                type="button"
                onClick={() => setZoomOffset((z) => Math.max(-1.8, z - 0.6))}
                aria-label="Zoom in 3D model"
                className={`flex h-7 w-7 items-center justify-center border cursor-pointer ${
                  dark
                    ? 'border-[#F4F1E8]/25 bg-[#171717]/85 text-[#F4F1E8] hover:border-[#B6F33A]'
                    : 'border-[#171717]/25 bg-[#FAF8F2]/90 text-[#171717]'
                }`}
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setZoomOffset((z) => Math.min(1.8, z + 0.6))}
                aria-label="Zoom out 3D model"
                className={`flex h-7 w-7 items-center justify-center border cursor-pointer ${
                  dark
                    ? 'border-[#F4F1E8]/25 bg-[#171717]/85 text-[#F4F1E8] hover:border-[#B6F33A]'
                    : 'border-[#171717]/25 bg-[#FAF8F2]/90 text-[#171717]'
                }`}
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setManualExplode(0)
                  setZoomOffset(0)
                  setInternalMode('studio')
                  setResetKey((k) => k + 1)
                }}
                aria-label="Reset 3D camera"
                className={`flex h-7 w-7 items-center justify-center border cursor-pointer ${
                  dark
                    ? 'border-[#F4F1E8]/25 bg-[#171717]/85 text-[#F4F1E8] hover:border-[#B6F33A]'
                    : 'border-[#171717]/25 bg-[#FAF8F2]/90 text-[#171717]'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </WebGLErrorBoundary>
  )
}

interface Product3DCardCanvasProps {
  slug: string
  productName: string
  motionSignature?: MotionSignature
  dark?: boolean
  hovered?: boolean
  className?: string
}

const MAX_CARD_WEBGL_SLOTS = 6
const activeCardSlots = new Set<string>()
const slotListeners = new Map<string, (granted: boolean) => void>()

function claimCardSlot(id: string) {
  if (activeCardSlots.has(id)) {
    // Refresh LRU order
    activeCardSlots.delete(id)
    activeCardSlots.add(id)
    return
  }
  if (activeCardSlots.size >= MAX_CARD_WEBGL_SLOTS) {
    const oldest = activeCardSlots.values().next().value as string | undefined
    if (oldest) {
      activeCardSlots.delete(oldest)
      slotListeners.get(oldest)?.(false)
    }
  }
  activeCardSlots.add(id)
  slotListeners.get(id)?.(true)
}

function releaseCardSlot(id: string) {
  if (activeCardSlots.delete(id)) {
    slotListeners.get(id)?.(false)
  }
}

/**
 * Viewport-gated + pooled WebGL 3D card stage:
 * Caps simultaneous mounted card WebGL canvases to MAX_CARD_WEBGL_SLOTS
 * so 30-item catalog grids never exceed browser WebGL context limits.
 */
export const Product3DCardCanvas: React.FC<Product3DCardCanvasProps> = ({
  slug,
  productName,
  motionSignature = 'monolith-drop',
  dark = false,
  hovered = false,
  className = 'h-full w-full'
}) => {
  const slotId = useId()
  const hostRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [hasSlot, setHasSlot] = useState(false)
  const webglSupported = useWebGLSupport()

  useEffect(() => {
    slotListeners.set(slotId, setHasSlot)
    return () => {
      slotListeners.delete(slotId)
      releaseCardSlot(slotId)
    }
  }, [slotId])

  useEffect(() => {
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setInView(entry.isIntersecting)
        }
      },
      { rootMargin: '0px', threshold: 0.02 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!webglSupported) return
    if (inView || hovered) {
      claimCardSlot(slotId)
    } else {
      releaseCardSlot(slotId)
    }
  }, [webglSupported, inView, hovered, slotId])

  const fallbackNode = (
    <WireframeStandbyPlate
      productName={productName}
      dark={dark}
      className={className}
      label="LIVE 3D MODEL"
    />
  )

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden ${className}`}
      aria-label={`Interactive 3D view of ${productName}`}
    >
      {webglSupported && hasSlot && (inView || hovered) ? (
        <WebGLErrorBoundary fallback={fallbackNode}>
          <Canvas
            dpr={[1, 1.35]}
            camera={{ position: [0, 0.35, 5.1], fov: 38 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'low-power',
              toneMapping: THREE.ACESFilmicToneMapping
            }}
            className="h-full w-full cursor-grab active:cursor-grabbing"
          >
            <SceneRig
              slug={slug}
              motionSignature={motionSignature}
              manualExplode={hovered ? 0.35 : 0}
              manualZoomOffset={hovered ? -0.35 : 0}
              autoSpin
              dark={dark}
              compact
            />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        fallbackNode
      )}
    </div>
  )
}
