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
} from './PBRTextures'
import {
  AeroSpoilerBookendMesh,
  AtelierInvisibleUmbrellaMesh,
  CrystalAnvilMesh,
  FullWetTyreMesh,
  FurryWineGlassMesh,
  GoldenIceMesh,
  InklessFountainPenMesh,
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
    // Smooth spline profile eliminates polygonal flat chords on the borosilicate belly
    const outerCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, -1.08),
      new THREE.Vector2(0.56, -1.08),
      new THREE.Vector2(0.81, -0.78),
      new THREE.Vector2(0.84, -0.22),
      new THREE.Vector2(0.54, 0.38),
      new THREE.Vector2(0.28, 0.78),
      new THREE.Vector2(0.27, 1.08),
      new THREE.Vector2(0.35, 1.15)
    ])
    const outerPts = outerCurve.getPoints(34)
    const innerPts = [
      new THREE.Vector2(0.3, 1.17),
      new THREE.Vector2(0.22, 1.07),
      new THREE.Vector2(0.23, 0.78),
      new THREE.Vector2(0.72, -0.22),
      new THREE.Vector2(0.68, -0.8),
      new THREE.Vector2(0.0, -0.92)
    ]
    return new THREE.LatheGeometry([...outerPts, ...innerPts], 64)
  }, [])

  return (
    <group>
      <mesh geometry={carafeGeo} position={[0, -0.02, 0]} castShadow>
        <meshPhysicalMaterial
          color="#EAF6FF"
          transparent
          opacity={0.28}
          ior={1.54}
          roughness={0.025}
          metalness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.02}
          reflectivity={1}
          envMapIntensity={2.8}
          depthWrite={false}
        />
      </mesh>

      {/* Seated Ground-Glass Tapered Stopper extending cleanly into the neck */}
      <group position={[0, 1.14 + explode * 0.68, 0]}>
        <mesh position={[0, -0.08, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.17, 0.36, 40]} />
          <meshPhysicalMaterial
            color="#F4F9FC"
            transparent
            opacity={0.5}
            roughness={0.14}
            ior={1.52}
            envMapIntensity={2.3}
          />
        </mesh>
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.27, 0.25, 0.12, 40]} />
          <meshPhysicalMaterial
            color="#EAF6FF"
            transparent
            opacity={0.44}
            roughness={0.06}
            ior={1.54}
            envMapIntensity={2.5}
          />
        </mesh>
      </group>

      {/* Flush Travertine Plinth (zero bottom carafe clipping) */}
      <RoundedBox
        args={[2.35, 0.24, 1.75]}
        radius={0.025}
        position={[0, -1.24 - explode * 0.32, 0]}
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

/* 03. LUXURY AIR BOX — Brushed gunmetal mitered cube + crisp Acid Lime optical rim */
const LuxuryAirBoxMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#686E78'), [])
  const rimEdgesGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.72, 1.72, 1.72)), [])
  const outerRimEdgesGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.94, 1.94, 1.94)), [])
  const sep = explode * 0.56

  const struts: [number, number, number, number, number, number][] = [
    [-0.88, 0, -0.88, 0.095, 1.86, 0.095],
    [0.88, 0, -0.88, 0.095, 1.86, 0.095],
    [-0.88, 0, 0.88, 0.095, 1.86, 0.095],
    [0.88, 0, 0.88, 0.095, 1.86, 0.095],
    [0, 0.88, -0.88, 1.86, 0.095, 0.095],
    [0, 0.88, 0.88, 1.86, 0.095, 0.095],
    [0, -0.88, -0.88, 1.86, 0.095, 0.095],
    [0, -0.88, 0.88, 1.86, 0.095, 0.095],
    [-0.88, 0.88, 0, 0.095, 0.095, 1.86],
    [0.88, 0.88, 0, 0.095, 0.095, 1.86],
    [-0.88, -0.88, 0, 0.095, 0.095, 1.86],
    [0.88, -0.88, 0, 0.095, 0.095, 1.86]
  ]

  return (
    <group rotation={[0.08, 0.78, 0]}>
      {/* Brushed Gunmetal Anodized Aluminum Frame Struts */}
      {struts.map(([x, y, z, w, h, d], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            roughnessMap={metalPBR.roughnessMap}
            color="#6A707B"
            metalness={0.82}
            roughness={0.22}
            envMapIntensity={2.4}
          />
        </mesh>
      ))}

      {/* Crisp Dual Acid Lime Optical Edge Highlights */}
      <lineSegments geometry={rimEdgesGeo}>
        <lineBasicMaterial color="#B6F33A" />
      </lineSegments>
      <lineSegments geometry={outerRimEdgesGeo}>
        <lineBasicMaterial color="#9AE62E" transparent opacity={0.55} />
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
            opacity={0.2}
            roughness={0.04}
            metalness={0.14}
            ior={1.54}
            clearcoat={1}
            envMapIntensity={2.5}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Minimal Matte Charcoal Pedestal Base */}
      <RoundedBox
        args={[2.4, 0.26, 2.4]}
        radius={0.025}
        position={[0, -1.07 - explode * 0.35, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#25272C" roughness={0.58} metalness={0.2} />
      </RoundedBox>
    </group>
  )
}

/* 04. UNFINISHED NOTEBOOK — Open flat linen book with curving blank cotton spreads */
const UnfinishedNotebookMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const linenPBR = useMemo(() => getBookLinenPBR(), [])
  const floatRef = useRef<THREE.Group>(null)

  const createPageSide = (dir: number) => {
    const geo = new THREE.PlaneGeometry(1.18, 1.56, 24, 4)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const localX = pos.getX(i)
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
      floatRef.current.rotation.z = 0.28 + explode * 0.65 + Math.sin(t * 1.4) * 0.07
    }
  })

  return (
    <group rotation={[0.58, -0.35, 0.08]} position={[0, -0.05, 0]}>
      {/* Warm Belgian Linen Left & Right Hardcover Boards laid open */}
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
          color="#DED7C5"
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
          color="#DED7C5"
          roughness={0.88}
        />
      </RoundedBox>

      {/* Linen Spine Gutter */}
      <RoundedBox args={[0.16, 0.055, 1.66]} radius={0.015} position={[0, -0.09 - explode * 0.16, 0]}>
        <meshStandardMaterial
          map={linenPBR.map}
          normalMap={linenPBR.normalMap}
          color="#B5AC98"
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

      {/* Spine-Hinged Turning Cotton Leaf (pivots cleanly from gutter x = 0) */}
      <group ref={floatRef} position={[0, 0.075 + explode * 0.22, 0]}>
        <mesh geometry={rightPageGeo} position={[0.58, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <meshStandardMaterial color="#FCF9F2" roughness={0.94} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  )
}

/* 05. INVISIBLE UMBRELLA — Sleek matte handle + crystal ribs + spreaders + canopy scallops */
const InvisibleUmbrellaMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const { ribGeometries, spreaderGeos, scallopGeos } = useMemo(() => {
    const ribs: THREE.TubeGeometry[] = []
    const spreaders: THREE.TubeGeometry[] = []
    const scallops: THREE.TubeGeometry[] = []
    const tips: THREE.Vector3[] = []

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const tip = new THREE.Vector3(Math.cos(angle) * 1.24, 0.34, Math.sin(angle) * 1.24)
      tips.push(tip)

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 1.02, 0),
        new THREE.Vector3(Math.cos(angle) * 0.72, 0.9, Math.sin(angle) * 0.72),
        tip
      )
      ribs.push(new THREE.TubeGeometry(curve, 24, 0.017, 10, false))

      const spreaderCurve = new THREE.LineCurve3(
        new THREE.Vector3(Math.cos(angle) * 0.04, 0.44, Math.sin(angle) * 0.04),
        new THREE.Vector3(Math.cos(angle) * 0.62, 0.81, Math.sin(angle) * 0.62)
      )
      spreaders.push(new THREE.TubeGeometry(spreaderCurve, 6, 0.011, 8, false))
    }

    for (let i = 0; i < 8; i++) {
      const p1 = tips[i]
      const p2 = tips[(i + 1) % 8]
      const midAngle = ((i + 0.5) / 8) * Math.PI * 2
      const mid = new THREE.Vector3(Math.cos(midAngle) * 1.08, 0.43, Math.sin(midAngle) * 1.08)
      scallops.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p1, mid, p2), 14, 0.013, 8, false))
    }

    return { ribGeometries: ribs, spreaderGeos: spreaders, scallopGeos: scallops }
  }, [])

  return (
    <group>
      {/* Lifted cleanly above travertine slab so J-hook never clips plinth */}
      <group rotation={[0.12, 0.15, -0.4]} position={[0.08, 0.42, 0]}>
        {/* Matte Charcoal Shaft */}
        <mesh position={[0, -0.02, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.034, 2.08, 20]} />
          <meshStandardMaterial color="#27292E" roughness={0.42} metalness={0.34} />
        </mesh>

        {/* Top Ferrule */}
        <mesh position={[0, 1.12 + explode * 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.038, 0.24, 16]} />
          <meshStandardMaterial color="#2D2F35" roughness={0.4} metalness={0.34} />
        </mesh>

        {/* Sliding Runner Collar Ring */}
        <mesh position={[0, 0.44 + explode * 0.12, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.048, 0.11, 20]} />
          <meshStandardMaterial color="#C8A24E" metalness={0.85} roughness={0.26} />
        </mesh>

        {/* J-Hook Handle */}
        <group position={[0, -1.1 - explode * 0.32, 0]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.048, 0.32, 20]} />
            <meshStandardMaterial color="#242529" roughness={0.54} />
          </mesh>
          <mesh position={[0.14, -0.14, 0]} rotation={[0, 0, Math.PI]} castShadow>
            <torusGeometry args={[0.14, 0.048, 16, 28, Math.PI]} />
            <meshStandardMaterial color="#242529" roughness={0.54} />
          </mesh>
        </group>

        {/* 8 Skeletal Glass Ribs + 8 Inner Spreaders + 8 Scalloped Canopy Edges */}
        <group position={[0, explode * 0.34, 0]}>
          {ribGeometries.map((geo, idx) => (
            <mesh key={`rib-${idx}`} geometry={geo} castShadow>
              <meshPhysicalMaterial
                color="#EAF6FF"
                transparent
                opacity={0.54}
                roughness={0.04}
                metalness={0.14}
                ior={1.54}
                clearcoat={1}
                envMapIntensity={2.8}
                depthWrite={false}
              />
            </mesh>
          ))}
          {spreaderGeos.map((geo, idx) => (
            <mesh key={`spr-${idx}`} geometry={geo}>
              <meshPhysicalMaterial
                color="#DDF2FF"
                transparent
                opacity={0.44}
                roughness={0.06}
                ior={1.5}
                envMapIntensity={2.4}
                depthWrite={false}
              />
            </mesh>
          ))}
          {scallopGeos.map((geo, idx) => (
            <mesh key={`scl-${idx}`} geometry={geo}>
              <meshPhysicalMaterial
                color="#F2FAFF"
                transparent
                opacity={0.48}
                roughness={0.04}
                ior={1.54}
                envMapIntensity={2.8}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Limestone Museum Plinth Below */}
      <RoundedBox
        args={[2.3, 0.26, 1.7]}
        radius={0.025}
        position={[0, -1.32 - explode * 0.28, 0]}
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

/* 06. PREMIUM NOTHING JAR — Rounded-shoulder optical apothecary bottle + dipped wax drips */
const PremiumNothingJarMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const labelTex = useMemo(
    () => getTypographicLabelTexture('Premium Nothing', '100% Pure Vacancy', false),
    []
  )

  const bottleGeo = useMemo(() => {
    const outerCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, -0.96),
      new THREE.Vector2(0.62, -0.96),
      new THREE.Vector2(0.76, -0.8),
      new THREE.Vector2(0.78, 0.12),
      new THREE.Vector2(0.66, 0.42),
      new THREE.Vector2(0.34, 0.62),
      new THREE.Vector2(0.32, 0.88),
      new THREE.Vector2(0.39, 0.94)
    ])
    const outerPts = outerCurve.getPoints(30)
    const innerPts = [
      new THREE.Vector2(0.34, 0.96),
      new THREE.Vector2(0.25, 0.86),
      new THREE.Vector2(0.26, 0.6),
      new THREE.Vector2(0.66, 0.1),
      new THREE.Vector2(0.64, -0.78),
      new THREE.Vector2(0.0, -0.82)
    ]
    return new THREE.LatheGeometry([...outerPts, ...innerPts], 56)
  }, [])

  return (
    <group>
      <mesh geometry={bottleGeo} position={[0, -0.06, 0]} castShadow>
        <meshPhysicalMaterial
          color="#EAF6FF"
          transparent
          opacity={0.3}
          ior={1.55}
          roughness={0.03}
          metalness={0.12}
          clearcoat={1}
          envMapIntensity={2.6}
          depthWrite={false}
        />
      </mesh>

      {/* Curved Minimal Archive Seal flush against cylindrical torso */}
      <mesh position={[0, -0.32, 0]}>
        <cylinderGeometry args={[0.785, 0.785, 0.44, 48, 1, true, -0.68, 1.36]} />
        <meshStandardMaterial map={labelTex} roughness={0.62} />
      </mesh>

      {/* Matte Obsidian Dipped-Wax Stopper + Sculpted Wax Tears */}
      <group position={[0, 0.96 + explode * 0.65, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.42, 0.45, 0.34, 36]} />
          <meshStandardMaterial color="#18191D" roughness={0.44} metalness={0.12} />
        </mesh>
        {[
          { x: 0.31, y: -0.24, z: 0.28, h: 0.3 },
          { x: -0.29, y: -0.2, z: 0.29, h: 0.22 },
          { x: 0.12, y: -0.28, z: -0.36, h: 0.38 },
          { x: -0.35, y: -0.18, z: -0.12, h: 0.18 }
        ].map((d, idx) => (
          <mesh key={idx} position={[d.x, d.y, d.z]} castShadow>
            <capsuleGeometry args={[0.045, d.h, 8, 12]} />
            <meshStandardMaterial color="#18191D" roughness={0.44} metalness={0.12} />
          </mesh>
        ))}
      </group>

      {/* Limestone Pedestal flush beneath base */}
      <RoundedBox
        args={[2.35, 0.24, 1.75]}
        radius={0.025}
        position={[0, -1.16 - explode * 0.32, 0]}
        receiveShadow
      >
        <meshStandardMaterial map={stonePBR.map} normalMap={stonePBR.normalMap} roughness={0.8} />
      </RoundedBox>
    </group>
  )
}

/* 07. DECORATIVE USB CABLE — Collinear coiled cord + blind brass cylinders */
const DecorativeUsbCableMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const cordPBR = useMemo(() => getBraidedCordPBR(), [])
  const brassPBR = useMemo(() => getAnisotropicMetalPBR('#CFA952'), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])

  const { cordGeo, endA, endB } = useMemo(() => {
    const pts: THREE.Vector3[] = []
    const loops = 2.5
    const steps = 128
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const a = t * Math.PI * 2 * loops + Math.PI * 0.25
      const r = 0.72 + Math.sin(t * Math.PI) * 0.1
      const x = Math.cos(a) * r
      const z = Math.sin(a) * r * 0.85
      const y = -0.1 + t * 0.24
      pts.push(new THREE.Vector3(x, y, z))
    }
    // Smooth parallel S-tangents forward along +Z so solid brass pins sit perfectly collinear
    pts.unshift(new THREE.Vector3(0.42, -0.09, 0.98), new THREE.Vector3(0.42, -0.09, 0.76))
    pts.push(new THREE.Vector3(0.76, -0.09, 0.76), new THREE.Vector3(0.76, -0.09, 0.98))

    const curve = new THREE.CatmullRomCurve3(pts)
    return {
      cordGeo: new THREE.TubeGeometry(curve, 180, 0.072, 18, false),
      endA: new THREE.Vector3(0.42, -0.09, 1.0),
      endB: new THREE.Vector3(0.76, -0.09, 1.0)
    }
  }, [])

  return (
    <group rotation={[0.52, -0.34, 0]}>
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

      {/* Collinear Strain Reliefs + Twin Blind Solid Brass Cylinders (Zero USB Pins) */}
      {[endA, endB].map((p, idx) => (
        <group key={idx} position={[p.x, p.y + explode * 0.12, p.z + explode * 0.2]}>
          <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.088, 0.082, 0.12, 24]} />
            <meshStandardMaterial color="#18191D" roughness={0.55} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.34]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.096, 0.096, 0.52, 32]} />
            <meshStandardMaterial
              map={brassPBR.map}
              normalMap={brassPBR.normalMap}
              roughnessMap={brassPBR.roughnessMap}
              metalness={0.94}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Flush Travertine Desk Slab */}
      <RoundedBox
        args={[2.6, 0.2, 2.6]}
        radius={0.025}
        position={[0, -0.28 - explode * 0.35, 0]}
        receiveShadow
      >
        <meshStandardMaterial map={stonePBR.map} normalMap={stonePBR.normalMap} roughness={0.82} />
      </RoundedBox>
    </group>
  )
}

/* 08. UNNECESSARY BUTTON — Pitted volcanic basalt cube on cream plinth + crowned lime dome */
const UnnecessaryButtonMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const [pressed, setPressed] = useState(false)
  const basaltPBR = useMemo(() => getBasaltPBR(), [])
  const domeOffset = pressed ? -0.09 : explode * 0.62

  const domeGeo = useMemo(() => {
    const curve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, 0.14),
      new THREE.Vector2(0.28, 0.138),
      new THREE.Vector2(0.45, 0.112),
      new THREE.Vector2(0.48, 0.02),
      new THREE.Vector2(0.48, -0.11),
      new THREE.Vector2(0.0, -0.11)
    ])
    return new THREE.LatheGeometry(curve.getPoints(20), 48)
  }, [])

  return (
    <group rotation={[0.06, -0.78, 0]}>
      {/* Pitted Volcanic Charcoal Basalt Cube (high catchlight visibility) */}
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
          normalScale={new THREE.Vector2(2.8, 2.8)}
          roughnessMap={basaltPBR.roughnessMap}
          color="#585B61"
          roughness={0.84}
          metalness={0.08}
        />
      </RoundedBox>

      {/* Acid Lime Skirt & Crowned Plunger Dome */}
      <mesh position={[0, 0.56 + explode * 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.62, 0.055, 48]} />
        <meshStandardMaterial color="#B6F33A" roughness={0.32} metalness={0.12} />
      </mesh>
      <mesh
        geometry={domeGeo}
        position={[0, 0.68 + domeOffset, 0]}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        castShadow
      >
        <meshStandardMaterial color="#B6F33A" roughness={0.26} metalness={0.16} />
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

/* 09. LUXURY EMPTY FRAME — True 45° mitered American walnut portrait frame + brass slip */
const LuxuryEmptyFrameMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const walnutPBR = useMemo(() => getWalnutWoodPBR(), [])
  const gap = explode * 0.26

  const { topRailGeo, sideRailGeo } = useMemo(() => {
    const buildMiterBar = (outerLen: number, width: number, depth: number) => {
      const ho = outerLen / 2
      const hi = outerLen / 2 - width
      const shape = new THREE.Shape()
      shape.moveTo(-ho, width / 2)
      shape.lineTo(ho, width / 2)
      shape.lineTo(hi, -width / 2)
      shape.lineTo(-hi, -width / 2)
      shape.closePath()
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 2
      })
      geo.center()
      return geo
    }
    return {
      topRailGeo: buildMiterBar(1.96, 0.18, 0.16),
      sideRailGeo: buildMiterBar(2.48, 0.18, 0.16)
    }
  }, [])

  return (
    <group>
      {/* Top & Bottom 45° Mitered Walnut Mouldings */}
      <mesh geometry={topRailGeo} position={[0, 1.15 + gap, 0]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} color="#A67F5C" roughness={0.44} />
      </mesh>
      <mesh geometry={topRailGeo} position={[0, -1.15 - gap, 0]} rotation={[0, 0, Math.PI]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} color="#A67F5C" roughness={0.44} />
      </mesh>

      {/* Left & Right 45° Mitered Walnut Mouldings */}
      <mesh geometry={sideRailGeo} position={[-0.89 - gap, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} color="#A67F5C" roughness={0.44} />
      </mesh>
      <mesh geometry={sideRailGeo} position={[0.89 + gap, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <meshStandardMaterial map={walnutPBR.map} normalMap={walnutPBR.normalMap} color="#A67F5C" roughness={0.44} />
      </mesh>

      {/* Champagne Brass Inner Fillet Strips */}
      {[
        [0, 1.04 + gap * 0.85, 1.62, 0.04],
        [0, -1.04 - gap * 0.85, 1.62, 0.04],
        [-0.78 - gap * 0.85, 0, 0.04, 2.12],
        [0.78 + gap * 0.85, 0, 0.04, 2.12]
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.035]}>
          <boxGeometry args={[w, h, 0.08]} />
          <meshStandardMaterial color="#DFC072" metalness={0.92} roughness={0.22} />
        </mesh>
      ))}
    </group>
  )
}

/* 10. THE SILENT ALARM — Bead-blasted dark titanium drum on travertine + lime 12h dot */
const SilentAlarmMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#52565E'), [])
  const dotRef = useRef<THREE.Mesh | null>(null)

  useFrame(({ clock }) => {
    if (!dotRef.current) return
    dotRef.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 2.2) * 0.12)
  })

  return (
    <group rotation={[0.06, -0.26, 0]}>
      {/* Upright Anodized Titanium Drum seated flush atop travertine */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.98, 0.98, 0.62, 56]} />
        <meshStandardMaterial
          map={metalPBR.map}
          normalMap={metalPBR.normalMap}
          roughnessMap={metalPBR.roughnessMap}
          color="#565A63"
          metalness={0.76}
          roughness={0.28}
          envMapIntensity={1.95}
        />
      </mesh>

      {/* Chamfered Bezel Frame Ring */}
      <mesh position={[0, -0.01, 0.31 + explode * 0.25]} castShadow>
        <torusGeometry args={[0.93, 0.048, 16, 56]} />
        <meshStandardMaterial color="#676B75" metalness={0.82} roughness={0.24} envMapIntensity={1.95} />
      </mesh>

      {/* Recessed Deep Matte Charcoal Dial Face */}
      <mesh position={[0, -0.01, 0.315 + explode * 0.42]}>
        <circleGeometry args={[0.89, 56]} />
        <meshStandardMaterial color="#191A1D" roughness={0.88} metalness={0.1} />
      </mesh>

      {/* Single Calm Acid Lime Dot at 12 o'clock */}
      <mesh ref={dotRef} position={[0, 0.62, 0.33 + explode * 0.45]}>
        <circleGeometry args={[0.048, 24]} />
        <meshBasicMaterial color="#B6F33A" />
      </mesh>

      {/* Flush Cylindrical Side Snooze Pusher */}
      <mesh position={[0.99 + explode * 0.32, -0.01, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.12, 28]} />
        <meshStandardMaterial color="#636770" metalness={0.82} roughness={0.24} />
      </mesh>

      {/* Porous Pale Travertine Shelf */}
      <RoundedBox
        args={[2.7, 0.34, 1.65]}
        radius={0.025}
        position={[0, -1.16 - explode * 0.25, 0]}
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

/* 11. POCKET-SIZED NOTHING — Octagonal chamfered titanium clam case + 3-barrel hinge */
const PocketNothingMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#B8B7B2'), [])
  const lidAngle = -(0.88 + explode * 1.05)

  const { lowerShellGeo, lidShellGeo } = useMemo(() => {
    const makeOctagonHull = (w: number, d: number, chamfer: number, h: number) => {
      const hw = w / 2
      const hd = d / 2
      const s = new THREE.Shape()
      s.moveTo(-hw + chamfer, -hd)
      s.lineTo(hw - chamfer, -hd)
      s.lineTo(hw, -hd + chamfer)
      s.lineTo(hw, hd - chamfer)
      s.lineTo(hw - chamfer, hd)
      s.lineTo(-hw + chamfer, hd)
      s.lineTo(-hw, hd - chamfer)
      s.lineTo(-hw, -hd + chamfer)
      s.closePath()
      const geo = new THREE.ExtrudeGeometry(s, {
        depth: h,
        bevelEnabled: true,
        bevelThickness: 0.028,
        bevelSize: 0.024,
        bevelSegments: 3
      })
      geo.rotateX(-Math.PI / 2)
      geo.center()
      return geo
    }
    return {
      lowerShellGeo: makeOctagonHull(1.66, 1.16, 0.18, 0.22),
      lidShellGeo: makeOctagonHull(1.66, 1.16, 0.18, 0.14)
    }
  }, [])

  return (
    <group rotation={[0.45, -0.45, 0]}>
      {/* Octagonal Chamfered Lower Titanium Shell */}
      <mesh geometry={lowerShellGeo} position={[0, -0.14, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          map={metalPBR.map}
          normalMap={metalPBR.normalMap}
          roughnessMap={metalPBR.roughnessMap}
          metalness={0.92}
          roughness={0.24}
        />
      </mesh>

      {/* Stepped Brushed Inner Flange + Deep Charcoal Velvet Void Cavity */}
      <RoundedBox args={[1.44, 0.08, 0.96]} radius={0.03} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#8A8B8E" metalness={0.85} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[1.34, 0.1, 0.86]} radius={0.03} position={[0, -0.005, 0]}>
        <meshStandardMaterial color="#0A0A0C" roughness={0.99} />
      </RoundedBox>

      {/* Front Brass Thumbnail Clasp Notch */}
      <mesh position={[0, -0.04, 0.59]} castShadow>
        <boxGeometry args={[0.24, 0.06, 0.04]} />
        <meshStandardMaterial color="#CFA952" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Precision 3-Barrel Knuckle Hinge along Rear Spine */}
      {[-0.36, 0, 0.36].map((x, idx) => (
        <mesh key={idx} position={[x, 0.0, -0.58]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.048, 0.048, 0.18, 20]} />
          <meshStandardMaterial
            color={idx === 1 ? '#CFA952' : '#B8B7B2'}
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Hinged Upper Octagonal Lid */}
      <group position={[0, 0.01, -0.56]} rotation={[lidAngle, 0, 0]}>
        <mesh geometry={lidShellGeo} position={[0, 0.09, 0.56]} castShadow>
          <meshStandardMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            roughnessMap={metalPBR.roughnessMap}
            color="#C8C7C2"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  )
}

/* 12. PREMIUM PAPERWEIGHT — Glossy obsidian orb BESIDE wide upright brushed brass band */
const PremiumPaperweightMesh: React.FC<MeshProps> = ({ explode = 0 }) => {
  const brassPBR = useMemo(() => getAnisotropicMetalPBR('#CFA952'), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])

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
      <mesh position={[-0.72 - explode * 0.28, -0.18 + explode * 0.3, 0.08]} castShadow receiveShadow>
        <sphereGeometry args={[0.58, 56, 56]} />
        <meshPhysicalMaterial
          color="#24272E"
          roughness={0.05}
          metalness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.03}
          reflectivity={1}
          envMapIntensity={2.3}
        />
      </mesh>

      <group position={[0.72 + explode * 0.28, -0.18 + explode * 0.22, -0.04]} rotation={[0, -0.45, 0]}>
        <mesh geometry={brassRingGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={brassPBR.map}
            normalMap={brassPBR.normalMap}
            roughnessMap={brassPBR.roughnessMap}
            color="#E8C66D"
            metalness={0.94}
            roughness={0.2}
            envMapIntensity={2.1}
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
    case 'aero-spoiler-bookend':
      return <AeroSpoilerBookendMesh explode={explode} />
    case 'inkless-fountain-pen':
      return <InklessFountainPenMesh explode={explode} />
    default:
      return <LuxuryAirBoxMesh explode={explode} />
  }
}
