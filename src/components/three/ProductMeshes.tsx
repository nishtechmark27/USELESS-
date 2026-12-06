import React, { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import {
  getAnisotropicMetalPBR,
  getBasaltPBR,
  getBookLinenPBR,
  getBraidedCordPBR,
  getKilnBrickPBR,
  getTravertinePBR,
  getTypographicLabelTexture,
  getWalnutWoodPBR
} from './ProceduralTextures'
import {
  AtelierInvisibleUmbrellaMesh,
  CrystalAnvilMesh,
  FullWetTyreMesh,
  FurryWineGlassMesh,
  GoldenIceMesh,
  NeverbookMesh,
  NothingBoxMesh,
  Paperclip24kMesh,
  ParticipationTrophyMesh,
  PetRockMesh,
  PitwallWheelMesh,
  PremiumAirMesh,
  SilentVinylMesh,
  UnwiredHeadphonesMesh,
  UselessScissorsMesh,
  ZeroLapHelmetMesh
} from './NewProductMeshes'

interface MeshProps {
  explode?: number
}

/* 01. PREMIUM BRICK — Scorched terracotta/charcoal clay monolith on porous travertine */
const PremiumBrickMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const brickPBR = useMemo(() => getKilnBrickPBR(), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])

  return (
    <group rotation={[0.04, -0.35, 0]}>
      {/* Chamfered Scorched Mineral Clay Brick Monolith (matches premium-brick.jpg) */}
      <RoundedBox
        args={[1.95, 0.92, 0.96]}
        radius={0.075}
        smoothness={4}
        position={[0, 0.28 + explode * 0.52, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={brickPBR.map}
          normalMap={brickPBR.normalMap}
          normalScale={new THREE.Vector2(2.2, 2.2)}
          roughnessMap={brickPBR.roughnessMap}
          roughness={0.92}
          metalness={0.04}
        />
      </RoundedBox>

      {/* Thick Porous Limestone Travertine Slab */}
      <RoundedBox
        args={[2.75, 0.42, 2.15]}
        radius={0.025}
        smoothness={3}
        position={[0, -0.4 - explode * 0.42, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          normalScale={new THREE.Vector2(1.4, 1.4)}
          roughnessMap={stonePBR.roughnessMap}
          roughness={0.82}
          metalness={0.02}
        />
      </RoundedBox>
    </group>
  )
}

/* 02. INVISIBLE WATER — Teardrop hand-blown borosilicate carafe & tapered stopper */
const InvisibleWaterMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const carafeGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -1.1),
      new THREE.Vector2(0.56, -1.1),
      new THREE.Vector2(0.78, -0.82),
      new THREE.Vector2(0.84, -0.25),
      new THREE.Vector2(0.56, 0.35),
      new THREE.Vector2(0.28, 0.78),
      new THREE.Vector2(0.28, 1.08),
      new THREE.Vector2(0.35, 1.15),
      new THREE.Vector2(0.31, 1.17),
      new THREE.Vector2(0.23, 1.08),
      new THREE.Vector2(0.23, 0.78),
      new THREE.Vector2(0.72, -0.25),
      new THREE.Vector2(0.68, -0.82),
      new THREE.Vector2(0.0, -0.92)
    ]
    return new THREE.LatheGeometry(pts, 56)
  }, [])

  return (
    <group>
      <mesh geometry={carafeGeo} position={[0, 0.06, 0]} castShadow>
        <meshPhysicalMaterial
          color="#EAF6FF"
          transparent
          opacity={0.28}
          ior={1.54}
          roughness={0.03}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.02}
          reflectivity={1}
          envMapIntensity={2.6}
          depthWrite={false}
        />
      </mesh>

      {/* Tapered Ground-Glass Stopper (matches invisible-water.svg) */}
      <group position={[0, 1.3 + explode * 0.68, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.25, 0.19, 0.34, 40]} />
          <meshPhysicalMaterial
            color="#F2F7FA"
            transparent
            opacity={0.48}
            roughness={0.14}
            ior={1.5}
            envMapIntensity={2.2}
          />
        </mesh>
      </group>

      {/* Travertine Plinth */}
      <RoundedBox
        args={[2.35, 0.24, 1.75]}
        radius={0.02}
        position={[0, -1.18 - explode * 0.32, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          roughness={0.8}
        />
      </RoundedBox>
    </group>
  )
}

/* 03. LUXURY AIR BOX — Pure brushed obsidian mitered cube + razor green perimeter glow */
const LuxuryAirBoxMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#3A3D42'), [])
  const rimEdgesGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.66, 1.66, 1.66)), [])
  const sep = explode * 0.56

  const struts: [number, number, number, number, number, number][] = [
    [-0.88, 0, -0.88, 0.11, 1.87, 0.11],
    [0.88, 0, -0.88, 0.11, 1.87, 0.11],
    [-0.88, 0, 0.88, 0.11, 1.87, 0.11],
    [0.88, 0, 0.88, 0.11, 1.87, 0.11],
    [0, 0.88, -0.88, 1.87, 0.11, 0.11],
    [0, 0.88, 0.88, 1.87, 0.11, 0.11],
    [0, -0.88, -0.88, 1.87, 0.11, 0.11],
    [0, -0.88, 0.88, 1.87, 0.11, 0.11],
    [-0.88, 0.88, 0, 0.11, 0.11, 1.87],
    [0.88, 0.88, 0, 0.11, 0.11, 1.87],
    [-0.88, -0.88, 0, 0.11, 0.11, 1.87],
    [0.88, -0.88, 0, 0.11, 0.11, 1.87]
  ]

  return (
    <group rotation={[0.08, 0.78, 0]}>
      {/* Brushed Dark Anodized Aluminum Miter Struts */}
      {struts.map(([x, y, z, w, h, d], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            roughnessMap={metalPBR.roughnessMap}
            color="#36393F"
            metalness={0.92}
            roughness={0.22}
            envMapIntensity={2.0}
          />
        </mesh>
      ))}

      {/* Razor-Thin Internal Acid Lime Optical Rim Highlight (Clean EdgesGeometry, ZERO X triangles!) */}
      <lineSegments geometry={rimEdgesGeo}>
        <lineBasicMaterial color="#9AE62E" />
      </lineSegments>

      {/* Pure Empty Smoked Glass Panes separating outward on Explode */}
      {[
        [0, 0, 0.87 + sep, 0, 0],
        [0, 0, -0.87 - sep, 0, Math.PI],
        [0.87 + sep, 0, 0, 0, Math.PI / 2],
        [-0.87 - sep, 0, 0, 0, -Math.PI / 2],
        [0, 0.87 + sep, 0, -Math.PI / 2, 0],
        [0, -0.87 - sep, 0, Math.PI / 2, 0]
      ].map(([x, y, z, rx, ry], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[rx, ry, 0]}>
          <planeGeometry args={[1.64, 1.64]} />
          <meshPhysicalMaterial
            color="#E8F0EB"
            transparent
            opacity={0.18}
            roughness={0.04}
            metalness={0.15}
            ior={1.54}
            clearcoat={1}
            envMapIntensity={2.4}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Minimal Obsidian Display Pedestal Base */}
      <RoundedBox
        args={[2.4, 0.26, 2.4]}
        radius={0.02}
        position={[0, -1.07 - explode * 0.35, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#18191B" roughness={0.62} metalness={0.18} />
      </RoundedBox>
    </group>
  )
}

/* 04. UNFINISHED NOTEBOOK — Open flat linen book with curving blank cotton spreads */
const UnfinishedNotebookMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const linenPBR = useMemo(() => getBookLinenPBR(), [])
  const floatRef = useRef<THREE.Mesh>(null)

  // Gently arched open-page geometry from central spine gutter outward
  const createPageSide = (dir: number) => {
    const geo = new THREE.PlaneGeometry(1.18, 1.56, 22, 4)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const localX = pos.getX(i) // -0.59 .. +0.59
      const t = dir > 0 ? (localX + 0.59) / 1.18 : 1 - (localX + 0.59) / 1.18
      const archY = Math.sin(t * Math.PI) * 0.085 + (1 - Math.exp(-t * 4)) * 0.03
      pos.setZ(i, archY)
    }
    geo.computeVertexNormals()
    return geo
  }

  const leftPageGeo = useMemo(() => createPageSide(-1), [])
  const rightPageGeo = useMemo(() => createPageSide(1), [])

  useFrame(({ clock }) => {
    if (floatRef.current) {
      const t = clock.getElapsedTime()
      floatRef.current.rotation.y = -(0.08 + explode * 0.55 + Math.sin(t * 1.4) * 0.04)
    }
  })

  return (
    <group rotation={[0.58, -0.35, 0.08]} position={[0, -0.05, 0]}>
      {/* Linen Left & Right Hardcover Boards laid open */}
      <RoundedBox
        args={[1.28, 0.06, 1.66]}
        radius={0.015}
        position={[-0.68, -0.08 - explode * 0.16, 0]}
        rotation={[0, 0, -0.03]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={linenPBR.map}
          normalMap={linenPBR.normalMap}
          roughnessMap={linenPBR.roughnessMap}
          roughness={0.88}
        />
      </RoundedBox>
      <RoundedBox
        args={[1.28, 0.06, 1.66]}
        radius={0.015}
        position={[0.68, -0.08 - explode * 0.16, 0]}
        rotation={[0, 0, 0.03]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={linenPBR.map}
          normalMap={linenPBR.normalMap}
          roughnessMap={linenPBR.roughnessMap}
          roughness={0.88}
        />
      </RoundedBox>

      {/* Linen Spine Gutter */}
      <RoundedBox args={[0.16, 0.055, 1.66]} radius={0.015} position={[0, -0.09 - explode * 0.16, 0]}>
        <meshStandardMaterial
          map={linenPBR.map}
          normalMap={linenPBR.normalMap}
          color="#9E9482"
          roughness={0.9}
        />
      </RoundedBox>

      {/* Solid Cotton Paper Blocks */}
      <RoundedBox args={[1.18, 0.1, 1.56]} radius={0.01} position={[-0.62, 0.0 + explode * 0.05, 0]} castShadow>
        <meshStandardMaterial color="#EFE9DA" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[1.18, 0.1, 1.56]} radius={0.01} position={[0.62, 0.0 + explode * 0.05, 0]} castShadow>
        <meshStandardMaterial color="#EFE9DA" roughness={0.95} />
      </RoundedBox>

      {/* Curved Open Top Cotton Spreads (Zero Ink / Zero Lines) */}
      <mesh
        geometry={leftPageGeo}
        position={[-0.62, 0.06 + explode * 0.14, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#FAF6EC" roughness={0.94} side={THREE.DoubleSide} />
      </mesh>
      <mesh
        geometry={rightPageGeo}
        position={[0.62, 0.06 + explode * 0.14, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#FBF8EE" roughness={0.94} side={THREE.DoubleSide} />
      </mesh>

      {/* Floating Mid-Turned Blank Leaf */}
      <mesh
        ref={floatRef}
        position={[0.02, 0.09 + explode * 0.22, 0]}
        rotation={[0, -0.15, Math.PI * 0.06]}
        castShadow
      >
        <boxGeometry args={[1.15, 0.01, 1.54]} />
        <meshStandardMaterial color="#FCF9F2" roughness={0.95} />
      </mesh>
    </group>
  )
}

/* 05. INVISIBLE UMBRELLA — Sleek matte charcoal handle + crystal clear ribs (matches reference) */
const InvisibleUmbrellaMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const ribGeometries = useMemo(() => {
    const geos: THREE.TubeGeometry[] = []
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 1.02, 0),
        new THREE.Vector3(Math.cos(angle) * 0.72, 0.9, Math.sin(angle) * 0.72),
        new THREE.Vector3(Math.cos(angle) * 1.24, 0.34, Math.sin(angle) * 1.24)
      )
      geos.push(new THREE.TubeGeometry(curve, 24, 0.017, 10, false))
    }
    return geos
  }, [])

  return (
    <group>
      <group rotation={[0.12, 0.15, -0.42]} position={[0.06, 0.12, 0]}>
        {/* Matte Charcoal Shaft */}
        <mesh position={[0, -0.04, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.034, 2.15, 20]} />
          <meshStandardMaterial color="#1E1F22" roughness={0.45} metalness={0.3} />
        </mesh>

        {/* Top Ferrule */}
        <mesh position={[0, 1.15 + explode * 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.038, 0.24, 16]} />
          <meshStandardMaterial color="#232428" roughness={0.42} metalness={0.3} />
        </mesh>

        {/* J-Hook Handle */}
        <group position={[0, -1.16 - explode * 0.32, 0]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.048, 0.32, 20]} />
            <meshStandardMaterial color="#1B1B1D" roughness={0.58} />
          </mesh>
          <mesh position={[0.14, -0.14, 0]} rotation={[0, 0, Math.PI]} castShadow>
            <torusGeometry args={[0.14, 0.048, 16, 28, Math.PI]} />
            <meshStandardMaterial color="#1B1B1D" roughness={0.58} />
          </mesh>
        </group>

        {/* 8 Crystal-Clear Skeletal Glass Ribs (Zero Fabric Canopy) */}
        <group position={[0, explode * 0.34, 0]}>
          {ribGeometries.map((geo, idx) => (
            <mesh key={idx} geometry={geo} castShadow>
              <meshPhysicalMaterial
                color="#EAF6FF"
                transparent
                opacity={0.46}
                roughness={0.05}
                metalness={0.14}
                ior={1.52}
                clearcoat={1}
                envMapIntensity={2.6}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Limestone Museum Plinth Below */}
      <RoundedBox
        args={[2.3, 0.28, 1.7]}
        radius={0.02}
        position={[0, -1.18 - explode * 0.28, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          roughness={0.82}
        />
      </RoundedBox>
    </group>
  )
}

/* 06. PREMIUM NOTHING JAR — Square-shouldered optical apothecary bottle + wax cap */
const PremiumNothingJarMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const labelTex = useMemo(
    () => getTypographicLabelTexture('Premium Nothing', '100% Pure Vacancy', false),
    []
  )

  return (
    <group>
      <RoundedBox
        args={[1.38, 1.56, 1.38]}
        radius={0.16}
        smoothness={4}
        position={[0, -0.08, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color="#EAF6FF"
          transparent
          opacity={0.32}
          ior={1.54}
          roughness={0.03}
          metalness={0.12}
          clearcoat={1}
          envMapIntensity={2.6}
          depthWrite={false}
        />
      </RoundedBox>

      {/* Front Minimal Archive Seal */}
      <mesh position={[0, -0.1, 0.7]}>
        <planeGeometry args={[0.88, 0.4]} />
        <meshStandardMaterial map={labelTex} roughness={0.65} />
      </mesh>

      {/* Matte Obsidian Wax Seal Cap */}
      <group position={[0, 0.88 + explode * 0.65, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.52, 0.56, 0.4, 36]} />
          <meshStandardMaterial color="#161618" roughness={0.48} metalness={0.1} />
        </mesh>
      </group>

      {/* Limestone Pedestal */}
      <RoundedBox
        args={[2.35, 0.24, 1.75]}
        radius={0.02}
        position={[0, -1.04 - explode * 0.32, 0]}
        receiveShadow
      >
        <meshStandardMaterial map={stonePBR.map} normalMap={stonePBR.normalMap} roughness={0.8} />
      </RoundedBox>
    </group>
  )
}

/* 07. DECORATIVE USB CABLE — Coiled black/gold herringbone cord + blind brass cylinders */
const DecorativeUsbCableMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const cordPBR = useMemo(() => getBraidedCordPBR(), [])
  const brassPBR = useMemo(() => getAnisotropicMetalPBR('#CFA952'), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])

  const { cordGeo, endA, endB } = useMemo(() => {
    const pts: THREE.Vector3[] = []
    const loops = 2.65
    const steps = 140
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const a = t * Math.PI * 2 * loops
      const r = 0.72 + Math.sin(t * Math.PI) * 0.12
      const x = Math.cos(a) * r
      const z = Math.sin(a) * r * 0.88
      const y = -0.1 + t * 0.28 + Math.sin(a * 0.5) * 0.03
      pts.push(new THREE.Vector3(x, y, z))
    }
    // Lead both ends cleanly forward-right side-by-side just like decorative-usb-cable.jpg!
    const pA = new THREE.Vector3(0.45, -0.08, 0.92)
    const pB = new THREE.Vector3(0.75, -0.08, 0.76)
    pts.unshift(pB)
    pts.push(pA)
    const curve = new THREE.CatmullRomCurve3(pts)
    return {
      cordGeo: new THREE.TubeGeometry(curve, 180, 0.072, 18, false),
      endA: pA,
      endB: pB
    }
  }, [])

  return (
    <group rotation={[0.55, -0.4, 0]}>
      {/* Braided Black + Metallic Gold Woven Cord */}
      <mesh geometry={cordGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={cordPBR.map}
          normalMap={cordPBR.normalMap}
          normalScale={new THREE.Vector2(2.2, 2.2)}
          roughnessMap={cordPBR.roughnessMap}
          roughness={0.72}
          metalness={0.22}
        />
      </mesh>

      {/* Twin Parallel Solid Brushed-Gold Blind Cylinders (Zero USB Pins) */}
      {[endA, endB].map((p, idx) => (
        <mesh
          key={idx}
          position={[p.x + (idx === 0 ? 0.16 : 0.14), p.y + explode * 0.12, p.z + 0.18 + explode * 0.2]}
          rotation={[Math.PI / 2, 0, -0.48]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.095, 0.095, 0.52, 32]} />
          <meshStandardMaterial
            map={brassPBR.map}
            normalMap={brassPBR.normalMap}
            roughnessMap={brassPBR.roughnessMap}
            metalness={0.94}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Subtle Travertine Base */}
      <RoundedBox
        args={[2.6, 0.2, 2.6]}
        radius={0.02}
        position={[0, -0.32 - explode * 0.35, 0]}
        receiveShadow
      >
        <meshStandardMaterial map={stonePBR.map} normalMap={stonePBR.normalMap} roughness={0.82} />
      </RoundedBox>
    </group>
  )
}

/* 08. UNNECESSARY BUTTON — Pitted volcanic basalt cube on cream plinth + lime cap */
const UnnecessaryButtonMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const [pressed, setPressed] = useState(false)
  const basaltPBR = useMemo(() => getBasaltPBR(), [])
  const domeOffset = pressed ? -0.09 : explode * 0.62

  return (
    <group rotation={[0.06, -0.78, 0]}>
      {/* Porous Honed Black Basalt Cube (matches unnecessary-button.jpg) */}
      <RoundedBox
        args={[1.65, 1.38, 1.65]}
        radius={0.045}
        smoothness={4}
        position={[0, -0.14, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={basaltPBR.map}
          normalMap={basaltPBR.normalMap}
          normalScale={new THREE.Vector2(2.4, 2.4)}
          roughnessMap={basaltPBR.roughnessMap}
          roughness={0.88}
          metalness={0.06}
        />
      </RoundedBox>

      {/* Acid Lime Skirt & Clickable Plunger Puck */}
      <mesh position={[0, 0.56 + explode * 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.62, 0.055, 48]} />
        <meshStandardMaterial color="#B6F33A" roughness={0.32} metalness={0.12} />
      </mesh>
      <mesh
        position={[0, 0.68 + domeOffset, 0]}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        castShadow
      >
        <cylinderGeometry args={[0.46, 0.48, 0.24, 48]} />
        <meshStandardMaterial color="#B6F33A" roughness={0.28} metalness={0.14} />
      </mesh>

      {/* Crisp Off-White Ceramic Plinth Base */}
      <RoundedBox
        args={[2.18, 0.28, 2.18]}
        radius={0.025}
        smoothness={3}
        position={[0, -0.96 - explode * 0.32, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#ECE8DE" roughness={0.62} metalness={0.02} />
      </RoundedBox>
    </group>
  )
}

/* 09. LUXURY EMPTY FRAME — Walnut hardwood portrait rails + brass slip liner (hollow) */
const LuxuryEmptyFrameMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const walnutPBR = useMemo(() => getWalnutWoodPBR(), [])
  const gap = explode * 0.26

  return (
    <group>
      {/* Top & Bottom Walnut Moulding */}
      <RoundedBox args={[1.95, 0.17, 0.17]} radius={0.02} position={[0, 1.15 + gap, 0]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} roughness={0.46} />
      </RoundedBox>
      <RoundedBox args={[1.95, 0.17, 0.17]} radius={0.02} position={[0, -1.15 - gap, 0]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} roughness={0.46} />
      </RoundedBox>

      {/* Left & Right Walnut Moulding */}
      <RoundedBox args={[0.17, 2.47, 0.17]} radius={0.02} position={[-0.89 - gap, 0, 0]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} roughness={0.46} />
      </RoundedBox>
      <RoundedBox args={[0.17, 2.47, 0.17]} radius={0.02} position={[0.89 + gap, 0, 0]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} roughness={0.46} />
      </RoundedBox>

      {/* Champagne Brass Inner Fillet Strips */}
      {[
        [0, 1.04 + gap * 0.85, 1.62, 0.04],
        [0, -1.04 - gap * 0.85, 1.62, 0.04],
        [-0.78 - gap * 0.85, 0, 0.04, 2.12],
        [0.78 + gap * 0.85, 0, 0.04, 2.12]
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.035]}>
          <boxGeometry args={[w, h, 0.08]} />
          <meshStandardMaterial color="#D4B56C" metalness={0.9} roughness={0.24} />
        </mesh>
      ))}
    </group>
  )
}

/* 10. THE SILENT ALARM — Upright charcoal puck facing front 3/4 + single 12-o'clock lime dot */
const SilentAlarmMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#2E3035'), [])
  const dotRef = useRef<THREE.Mesh | null>(null)

  useFrame(({ clock }) => {
    if (!dotRef.current) return
    dotRef.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 2.2) * 0.12)
  })

  return (
    <group rotation={[0.06, -0.26, 0]}>
      {/* Upright Anodized Charcoal Puck Drum sitting directly on Travertine (matches the-silent-alarm.jpg) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.98, 0.98, 0.62, 56]} />
        <meshStandardMaterial
          map={metalPBR.map}
          normalMap={metalPBR.normalMap}
          roughnessMap={metalPBR.roughnessMap}
          color="#2A2B2F"
          metalness={0.78}
          roughness={0.32}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Chamfered Bezel Frame Ring */}
      <mesh position={[0, -0.02, 0.31 + explode * 0.25]} castShadow>
        <torusGeometry args={[0.93, 0.048, 16, 56]} />
        <meshStandardMaterial color="#34363B" metalness={0.82} roughness={0.26} envMapIntensity={1.6} />
      </mesh>

      {/* Recessed Deep Matte Charcoal Dial Face (No hands, no digits) */}
      <mesh position={[0, -0.02, 0.315 + explode * 0.42]}>
        <circleGeometry args={[0.89, 56]} />
        <meshStandardMaterial color="#141416" roughness={0.92} metalness={0.08} />
      </mesh>

      {/* Single Calm Acid Lime Dot at 12 o'clock */}
      <mesh ref={dotRef} position={[0, 0.61, 0.33 + explode * 0.45]}>
        <circleGeometry args={[0.046, 24]} />
        <meshBasicMaterial color="#B6F33A" />
      </mesh>

      {/* Flush Cylindrical Side Snooze Pusher on Right Flank */}
      <mesh position={[0.99 + explode * 0.32, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.12, 28]} />
        <meshStandardMaterial color="#36383E" metalness={0.82} roughness={0.26} />
      </mesh>

      {/* Porous Pale Travertine Shelf */}
      <RoundedBox
        args={[2.7, 0.34, 1.65]}
        radius={0.025}
        position={[0, -1.18 - explode * 0.25, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          roughnessMap={stonePBR.roughnessMap}
          roughness={0.82}
        />
      </RoundedBox>
    </group>
  )
}

/* 11. POCKET-SIZED NOTHING — Chamfered brushed titanium case + velvet tray (matches reference) */
const PocketNothingMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#B4B3AE'), [])
  const lidAngle = -(0.88 + explode * 1.05)

  return (
    <group rotation={[0.45, -0.45, 0]}>
      <RoundedBox args={[1.65, 0.28, 1.15]} radius={0.09} smoothness={3} position={[0, -0.14, 0]} castShadow>
        <meshStandardMaterial
          map={metalPBR.map}
          normalMap={metalPBR.normalMap}
          roughnessMap={metalPBR.roughnessMap}
          metalness={0.92}
          roughness={0.26}
        />
      </RoundedBox>

      {/* Deep Flocked Charcoal Velvet Void Cavity */}
      <RoundedBox args={[1.38, 0.12, 0.9]} radius={0.04} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#09090B" roughness={0.99} />
      </RoundedBox>

      {/* Hinged Upper Lid */}
      <group position={[0, 0.01, -0.55]} rotation={[lidAngle, 0, 0]}>
        <RoundedBox args={[1.65, 0.2, 1.15]} radius={0.09} smoothness={3} position={[0, 0.1, 0.55]} castShadow>
          <meshStandardMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            roughnessMap={metalPBR.roughnessMap}
            color="#C2C1BC"
            metalness={0.92}
            roughness={0.24}
          />
        </RoundedBox>
      </group>
    </group>
  )
}

/* 12. PREMIUM PAPERWEIGHT — Glossy obsidian orb BESIDE wide upright brushed brass band */
const PremiumPaperweightMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const brassPBR = useMemo(() => getAnisotropicMetalPBR('#CFA952'), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])

  // Wide flat-wall extruded hollow brass cylinder band matching premium-paperweight.jpg
  const brassRingGeo = useMemo(() => {
    const outer = new THREE.Shape()
    outer.absarc(0, 0, 0.56, 0, Math.PI * 2, false)
    const inner = new THREE.Path()
    inner.absarc(0, 0, 0.39, 0, Math.PI * 2, true)
    outer.holes.push(inner)

    const g = new THREE.ExtrudeGeometry(outer, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 56
    })
    g.center()
    return g
  }, [])

  return (
    <group rotation={[0.12, -0.1, 0]}>
      {/* Left: Mirror-Polished Black Obsidian Sphere resting cleanly on Limestone */}
      <mesh position={[-0.72 - explode * 0.28, -0.18 + explode * 0.3, 0.08]} castShadow receiveShadow>
        <sphereGeometry args={[0.58, 56, 56]} />
        <meshPhysicalMaterial
          color="#101114"
          roughness={0.04}
          metalness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.03}
          reflectivity={1}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* Right: Wide Upright Brushed Solid Brass Cylinder Ring standing side-by-side */}
      <group position={[0.72 + explode * 0.28, -0.18 + explode * 0.22, -0.04]} rotation={[0, -0.45, 0]}>
        <mesh geometry={brassRingGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={brassPBR.map}
            normalMap={brassPBR.normalMap}
            roughnessMap={brassPBR.roughnessMap}
            color="#D4AF5A"
            metalness={0.94}
            roughness={0.22}
            envMapIntensity={1.9}
          />
        </mesh>
      </group>

      {/* Textured Warm Limestone Plinth */}
      <RoundedBox
        args={[2.95, 0.36, 1.95]}
        radius={0.025}
        position={[0, -0.94 - explode * 0.3, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          roughnessMap={stonePBR.roughnessMap}
          roughness={0.82}
        />
      </RoundedBox>
    </group>
  )
}

export const Product3DMesh: React.FC<{ slug: string; explode?: number }> = ({ slug, explode = 0 }) => {
  switch (slug) {
    case 'premium-brick':
      return <PremiumBrickMesh explode={explode} />
    case 'invisible-water':
      return <InvisibleWaterMesh explode={explode} />
    case 'luxury-air-box':
      return <LuxuryAirBoxMesh explode={explode} />
    case 'unfinished-notebook':
      return <UnfinishedNotebookMesh explode={explode} />
    case 'invisible-umbrella':
      return <InvisibleUmbrellaMesh explode={explode} />
    case 'premium-nothing-jar':
      return <PremiumNothingJarMesh explode={explode} />
    case 'decorative-usb-cable':
      return <DecorativeUsbCableMesh explode={explode} />
    case 'unnecessary-button':
      return <UnnecessaryButtonMesh explode={explode} />
    case 'luxury-empty-frame':
      return <LuxuryEmptyFrameMesh explode={explode} />
    case 'the-silent-alarm':
      return <SilentAlarmMesh explode={explode} />
    case 'pocket-sized-nothing':
      return <PocketNothingMesh explode={explode} />
    case 'premium-paperweight':
      return <PremiumPaperweightMesh explode={explode} />
    case 'full-wet-tyre':
      return <FullWetTyreMesh explode={explode} />
    case 'furry-wine-glass':
      return <FurryWineGlassMesh explode={explode} />
    case 'useless-scissors':
      return <UselessScissorsMesh explode={explode} />
    case 'the-pitwall-wheel':
      return <PitwallWheelMesh explode={explode} />
    case 'zero-lap-helmet':
      return <ZeroLapHelmetMesh explode={explode} />
    case 'participation-trophy-2':
      return <ParticipationTrophyMesh explode={explode} />
    case 'premium-air':
      return <PremiumAirMesh explode={explode} />
    case 'the-invisible-umbrella':
      return <AtelierInvisibleUmbrellaMesh explode={explode} />
    case 'golden-ice':
      return <GoldenIceMesh explode={explode} />
    case 'the-neverbook':
      return <NeverbookMesh explode={explode} />
    case 'nothing-box':
      return <NothingBoxMesh explode={explode} />
    case 'the-pet-rock':
      return <PetRockMesh explode={explode} />
    case 'silent-vinyl':
      return <SilentVinylMesh explode={explode} />
    case 'crystal-anvil':
      return <CrystalAnvilMesh explode={explode} />
    case 'unwired-headphones':
      return <UnwiredHeadphonesMesh explode={explode} />
    case '24k-paperclip':
      return <Paperclip24kMesh explode={explode} />
    default:
      return <LuxuryAirBoxMesh explode={explode} />
  }
}
