import React, { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import {
  getAnisotropicMetalPBR,
  getBasaltPBR,
  getBookLinenPBR,
  getCarbonTwillPBR,
  getEngravedScissorsTexture,
  getPitwallScreenTexture,
  getPressureGaugeTexture,
  getTravertinePBR,
  getTrophyPlaqueTexture,
  getTypographicLabelTexture,
  getVinylGrooveTexture,
  getWalnutWoodPBR,
  getWetSidewallPBR,
  getWetTreadPBR
} from './PBRTextures'

export interface NewMeshProps {
  explode?: number
}

function seededRand(seed: number): number {
  const s = Math.sin(seed * 91.3458) * 47453.5453
  return s - Math.floor(s)
}

/* -------------------------------------------------------------------------- */
/* 13. FULL WET™ TYRE — Sculpted vulcanized black rubber tread + blue stripe  */
/* -------------------------------------------------------------------------- */
export const FullWetTyreMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const wheelRef = useRef<THREE.Group>(null)
  const treadPBR = useMemo(() => getWetTreadPBR(), [])
  const sidewallPBR = useMemo(() => getWetSidewallPBR(), [])
  const alloyPBR = useMemo(() => getAnisotropicMetalPBR('#2E3138'), [])

  // Crowned radial tyre tread geometry matching F1 Full Wet shoulder curvature
  const treadGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(1.03, -0.44),
      new THREE.Vector2(1.13, -0.4),
      new THREE.Vector2(1.18, -0.32),
      new THREE.Vector2(1.195, -0.16),
      new THREE.Vector2(1.2, 0),
      new THREE.Vector2(1.195, 0.16),
      new THREE.Vector2(1.18, 0.32),
      new THREE.Vector2(1.13, 0.4),
      new THREE.Vector2(1.03, 0.44)
    ]
    return new THREE.LatheGeometry(pts, 72)
  }, [])

  // Y-spoke racing wheel geometry (5 pairs = 10 forged spokes)
  const spokeAngles = useMemo(() => Array.from({ length: 5 }, (_, i) => (i / 5) * Math.PI * 2), [])

  useFrame((_, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.z -= delta * 0.22
    }
  })

  return (
    <group rotation={[0.06, -0.52, 0]} position={[0, -0.02, 0]}>
      <group ref={wheelRef}>
        {/* Vulcanized Matte-Charcoal Rubber Crown with Normal-Mapped Monsoon Hydro-Grooves */}
        <mesh geometry={treadGeo} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={treadPBR.map}
            normalMap={treadPBR.normalMap}
            normalScale={new THREE.Vector2(1.9, 1.9)}
            roughnessMap={treadPBR.roughnessMap}
            roughness={0.84}
            metalness={0.05}
          />
        </mesh>

        {/* Front & Rear Molded Sidewalls with Electric Wet Blue Band & P ZERO Lettering */}
        {[1, -1].map((side) => (
          <group key={side} position={[0, 0, side * (0.435 + explode * 0.24)]}>
            <mesh rotation={[0, side > 0 ? 0 : Math.PI, 0]} castShadow receiveShadow>
              <ringGeometry args={[0.66, 1.07, 72]} />
              <meshStandardMaterial
                map={sidewallPBR.map}
                normalMap={sidewallPBR.normalMap}
                normalScale={new THREE.Vector2(0.85, 0.85)}
                roughnessMap={sidewallPBR.roughnessMap}
                roughness={0.76}
                metalness={0.05}
              />
            </mesh>
            {/* Outer Tyre Bead Cushion Shoulder */}
            <mesh position={[0, 0, -side * 0.03]}>
              <torusGeometry args={[1.05, 0.055, 16, 64]} />
              <meshStandardMaterial color="#17191D" roughness={0.76} metalness={0.05} />
            </mesh>
          </group>
        ))}

        {/* Deep Forged Magnesium Alloy Rim Barrel */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, explode * 0.38]} castShadow receiveShadow>
          <cylinderGeometry args={[0.67, 0.67, 0.78, 48, 1, true]} />
          <meshStandardMaterial
            map={alloyPBR.map}
            normalMap={alloyPBR.normalMap}
            roughnessMap={alloyPBR.roughnessMap}
            color="#3D414A"
            metalness={0.88}
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Stepped Diamond-Cut Alloy Outer Rim Flange */}
        <mesh position={[0, 0, 0.37 + explode * 0.42]}>
          <torusGeometry args={[0.66, 0.032, 18, 56]} />
          <meshStandardMaterial color="#C8CDD6" metalness={0.95} roughness={0.16} />
        </mesh>

        {/* Internal Cross-Drilled Brake Disc Recessed Behind Wheel Spokes */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.05 - explode * 0.36]}>
          <cylinderGeometry args={[0.48, 0.48, 0.06, 40]} />
          <meshStandardMaterial color="#2C2E33" metalness={0.72} roughness={0.48} />
        </mesh>
        <RoundedBox
          args={[0.22, 0.4, 0.18]}
          radius={0.04}
          smoothness={3}
          position={[0.4, 0.12, -0.04 - explode * 0.45]}
          rotation={[0, 0, -0.32]}
          castShadow
        >
          <meshStandardMaterial color="#0076EC" metalness={0.65} roughness={0.22} />
        </RoundedBox>

        {/* Exposed Forged 10-Spoke Y-Wheel Spider & Center-Lock Nut */}
        <group position={[0, 0, 0.29 + explode * 0.56]}>
          {spokeAngles.map((a, idx) => (
            <group key={idx} rotation={[0, 0, a]}>
              <mesh position={[0.37, 0.062, 0]} rotation={[0, 0, 0.16]} castShadow>
                <boxGeometry args={[0.56, 0.048, 0.065]} />
                <meshStandardMaterial
                  map={alloyPBR.map}
                  normalMap={alloyPBR.normalMap}
                  color="#9AA0AA"
                  metalness={0.92}
                  roughness={0.2}
                />
              </mesh>
              <mesh position={[0.37, -0.062, 0]} rotation={[0, 0, -0.16]} castShadow>
                <boxGeometry args={[0.56, 0.048, 0.065]} />
                <meshStandardMaterial
                  map={alloyPBR.map}
                  normalMap={alloyPBR.normalMap}
                  color="#9AA0AA"
                  metalness={0.92}
                  roughness={0.2}
                />
              </mesh>
            </group>
          ))}

          {/* Machined Wheel Hat + Anodized Blue Center-Lock Hex Nut */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.19, 0.22, 0.12, 32]} />
            <meshStandardMaterial color="#25282E" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.075 + explode * 0.28]} castShadow>
            <cylinderGeometry args={[0.115, 0.13, 0.1, 6]} />
            <meshStandardMaterial color="#0076EC" metalness={0.78} roughness={0.2} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.13 + explode * 0.32]}>
            <cylinderGeometry args={[0.045, 0.045, 0.03, 20]} />
            <meshStandardMaterial color="#E5C634" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 14. FURRY™ WINE GLASS — Core77 6,200+ fine mink fur strands + clear crystal */
/* -------------------------------------------------------------------------- */
export const FurryWineGlassMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const furRef = useRef<THREE.InstancedMesh>(null)

  const glassPoints = useMemo(
    () => [
      new THREE.Vector2(0.01, -1.06),
      new THREE.Vector2(0.46, -1.05),
      new THREE.Vector2(0.46, -1.02),
      new THREE.Vector2(0.08, -0.94),
      new THREE.Vector2(0.065, -0.32),
      new THREE.Vector2(0.11, -0.22),
      new THREE.Vector2(0.56, 0.14),
      new THREE.Vector2(0.6, 0.62),
      new THREE.Vector2(0.51, 0.98),
      new THREE.Vector2(0.475, 0.98),
      new THREE.Vector2(0.55, 0.62),
      new THREE.Vector2(0.51, 0.18),
      new THREE.Vector2(0.06, -0.18),
      new THREE.Vector2(0.01, -0.18)
    ],
    []
  )

  const furGeo = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.0062, 0.19, 3, 1)
    geo.translate(0, 0.09, 0)
    return geo
  }, [])

  const hairData = useMemo(() => {
    const list: Array<{
      pos: THREE.Vector3
      quat: THREE.Quaternion
      scale: THREE.Vector3
      color: THREE.Color
    }> = []

    const up = new THREE.Vector3(0, 1, 0)
    const palette = [
      new THREE.Color('#2E2720'),
      new THREE.Color('#4E4338'),
      new THREE.Color('#7C6E5F'),
      new THREE.Color('#B5A897'),
      new THREE.Color('#DED6CA')
    ]

    let seed = 1

    const addHair = (pos: THREE.Vector3, normal: THREE.Vector3, lenScale: number, darkBias = false) => {
      const r1 = seededRand(seed++)
      const r2 = seededRand(seed++)
      const r3 = seededRand(seed++)
      const dir = normal
        .clone()
        .add(new THREE.Vector3((r1 - 0.5) * 0.34, (r2 - 0.5) * 0.24 - 0.08, (r3 - 0.5) * 0.34))
        .normalize()
      const q = new THREE.Quaternion().setFromUnitVectors(up, dir)
      const cIdx = darkBias
        ? Math.floor(r1 * 2)
        : Math.min(palette.length - 1, Math.floor(r1 * palette.length))
      const col = palette[cIdx].clone().multiplyScalar(0.9 + r2 * 0.22)
      list.push({
        pos,
        quat: q,
        scale: new THREE.Vector3(0.85 + r2 * 0.45, lenScale * (0.8 + r3 * 0.45), 0.85 + r2 * 0.45),
        color: col
      })
    }

    // 1. Dense Outer Bowl Coat (3,400 ultra-fine spiky hairs)
    for (let i = 0; i < 3400; i++) {
      const u = seededRand(seed++)
      const theta = seededRand(seed++) * Math.PI * 2
      const y = -0.2 + u * 1.18
      const profileR =
        u < 0.32
          ? 0.08 + Math.sin((u / 0.32) * (Math.PI / 2)) * 0.5
          : 0.58 - Math.pow((u - 0.32) / 0.68, 1.8) * 0.1
      const pos = new THREE.Vector3(Math.cos(theta) * profileR, y, Math.sin(theta) * profileR)
      const normal = new THREE.Vector3(Math.cos(theta), (0.35 - u) * 0.35, Math.sin(theta)).normalize()
      addHair(pos, normal, 1.05, false)
    }

    // 2. Inner Goblet Cavity + Top Fur Rim (1,200 dark plush inner strands)
    for (let i = 0; i < 1200; i++) {
      const u = 0.28 + seededRand(seed++) * 0.72
      const theta = seededRand(seed++) * Math.PI * 2
      const y = -0.15 + u * 1.12
      const r = u < 0.5 ? 0.45 : 0.54 - (u - 0.5) * 0.14
      const pos = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r)
      const normal = new THREE.Vector3(-Math.cos(theta), 0.36, -Math.sin(theta)).normalize()
      addHair(pos, normal, 0.88, true)
    }

    // 3. Stem Hairs (700 strands)
    for (let i = 0; i < 700; i++) {
      const u = seededRand(seed++)
      const theta = seededRand(seed++) * Math.PI * 2
      const y = -0.96 + u * 0.72
      const pos = new THREE.Vector3(Math.cos(theta) * 0.072, y, Math.sin(theta) * 0.072)
      const normal = new THREE.Vector3(Math.cos(theta), (u - 0.5) * 0.14, Math.sin(theta)).normalize()
      addHair(pos, normal, 0.85, false)
    }

    // 4. Circular Base Foot (900 dense starburst hairs)
    for (let i = 0; i < 900; i++) {
      const r = 0.07 + Math.sqrt(seededRand(seed++)) * 0.39
      const theta = seededRand(seed++) * Math.PI * 2
      const pos = new THREE.Vector3(Math.cos(theta) * r, -1.03, Math.sin(theta) * r)
      const normal = new THREE.Vector3(Math.cos(theta) * 0.72, 0.68, Math.sin(theta) * 0.72).normalize()
      addHair(pos, normal, 0.82, false)
    }

    return list
  }, [])

  useLayoutEffect(() => {
    const mesh = furRef.current
    if (!mesh) return
    const dummy = new THREE.Matrix4()
    for (let i = 0; i < hairData.length; i++) {
      const item = hairData[i]
      dummy.compose(item.pos, item.quat, item.scale)
      mesh.setMatrixAt(i, dummy)
      mesh.setColorAt(i, item.color)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [hairData])

  return (
    <group position={[0, 0.05, 0]}>
      {/* Crystal Clear Wine Glass Core (Visible crystal rim & rising when Explode clicked) */}
      <mesh position={[0, explode * 0.55, 0]} castShadow>
        <latheGeometry args={[glassPoints, 48]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.3}
          roughness={0.04}
          metalness={0.08}
          ior={1.52}
          clearcoat={1}
          clearcoatRoughness={0.03}
          envMapIntensity={2.6}
          depthWrite={false}
        />
      </mesh>

      {/* Soft Fleece Inner Undercoat */}
      <mesh position={[0, -explode * 0.15, 0]}>
        <latheGeometry args={[glassPoints, 32]} />
        <meshStandardMaterial color="#4A4036" roughness={0.96} transparent opacity={0.78} />
      </mesh>

      {/* 6,200 Fine Individually Visible Instanced Fur Strands */}
      <instancedMesh
        ref={furRef}
        args={[furGeo, undefined, hairData.length]}
        position={[0, -explode * 0.18, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial roughness={0.92} metalness={0.0} />
      </instancedMesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 15. USELESS™ SCISSORS — Seamless extruded El Casco Chrome 7" Shears        */
/* -------------------------------------------------------------------------- */
export const UselessScissorsMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#EFF2F6'), [])
  const engravedTex = useMemo(() => getEngravedScissorsTexture(), [])

  const { upperHalfGeo, lowerHalfGeo } = useMemo(() => {
    // Half A: seamless tapered blade -> shank -> offset upper thumb oval bow
    const sTop = new THREE.Shape()
    sTop.moveTo(-1.68, -0.005)
    sTop.quadraticCurveTo(-0.7, 0.125, 0.35, 0.13)
    sTop.quadraticCurveTo(0.85, 0.2, 1.15, 0.44)
    sTop.quadraticCurveTo(1.58, 0.56, 1.66, 0.28)
    sTop.quadraticCurveTo(1.66, 0.04, 1.18, 0.03)
    sTop.quadraticCurveTo(0.82, 0.03, 0.32, 0.0)
    sTop.lineTo(-1.68, -0.005)

    const holeTop = new THREE.Path()
    holeTop.absellipse(1.26, 0.25, 0.25, 0.145, 0, Math.PI * 2, true, 0.12)
    sTop.holes.push(holeTop)

    const gTop = new THREE.ExtrudeGeometry(sTop, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 3
    })
    gTop.translate(0, 0, -0.016)

    // Half B: seamless tapered blade -> lower forged shank -> offset lower finger oval bow
    const sBot = new THREE.Shape()
    sBot.moveTo(-1.68, 0.005)
    sBot.lineTo(0.32, 0.01)
    sBot.quadraticCurveTo(0.85, -0.02, 1.18, -0.02)
    sBot.quadraticCurveTo(1.68, -0.04, 1.72, -0.25)
    sBot.quadraticCurveTo(1.68, -0.49, 1.24, -0.45)
    sBot.quadraticCurveTo(0.88, -0.34, 0.35, -0.115)
    sBot.quadraticCurveTo(-0.7, -0.105, -1.68, 0.005)

    const holeBot = new THREE.Path()
    holeBot.absellipse(1.34, -0.24, 0.24, 0.135, 0, Math.PI * 2, true, -0.08)
    sBot.holes.push(holeBot)

    const gBot = new THREE.ExtrudeGeometry(sBot, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 3
    })
    gBot.translate(0, 0, -0.016)

    return { upperHalfGeo: gTop, lowerHalfGeo: gBot }
  }, [])

  return (
    <group rotation={[0.22, -0.24, 0.45]} position={[0, 0.02, 0]}>
      {/* Half A: Top Chrome Blade + Seamless Forged Loop */}
      <group position={[0, explode * 0.22, 0.02 + explode * 0.16]}>
        <mesh geometry={upperHalfGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            color="#F2F5F8"
            metalness={0.93}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={2.1}
          />
        </mesh>

        {/* Etched Script Engraving along Blade */}
        <mesh position={[-0.6, 0.06, 0.029]}>
          <planeGeometry args={[1.32, 0.095]} />
          <meshStandardMaterial
            map={engravedTex}
            metalness={0.85}
            roughness={0.22}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>

      {/* Half B: Bottom Mirror Chrome Blade + Offset Lower Loop */}
      <group position={[0, -explode * 0.22, -0.02 - explode * 0.16]}>
        <mesh geometry={lowerHalfGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            color="#E4E8EE"
            metalness={0.93}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={2.1}
          />
        </mesh>
      </group>

      {/* Mirror Chrome Slotted Hinge Pivot Screw */}
      <group position={[0.14, 0.01, explode * 0.42]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.068, 0.068, 0.105, 28]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.96} roughness={0.1} envMapIntensity={2} />
        </mesh>
        <mesh position={[0, 0, 0.055]} rotation={[0, 0, 0.42]}>
          <boxGeometry args={[0.11, 0.016, 0.015]} />
          <meshStandardMaterial color="#25282D" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 16. THE PITWALL WHEEL — Twill carbon butterfly + telemetry OLED + encoders */
/* -------------------------------------------------------------------------- */
export const PitwallWheelMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const carbonPBR = useMemo(() => getCarbonTwillPBR(), [])
  const screenTex = useMemo(() => getPitwallScreenTexture(), [])
  const dialXs = useMemo(() => [-0.46, 0, 0.46], [])

  return (
    <group rotation={[0.12, -0.22, 0]}>
      <RoundedBox args={[2.12, 1.28, 0.16]} radius={0.14} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={carbonPBR.map}
          normalMap={carbonPBR.normalMap}
          roughnessMap={carbonPBR.roughnessMap}
          roughness={0.32}
          metalness={0.35}
          clearcoat={0.92}
          clearcoatRoughness={0.08}
        />
      </RoundedBox>

      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[0.32, 1.05, 0.3]}
          radius={0.11}
          smoothness={4}
          position={[side * (0.98 + explode * 0.38), -0.02, 0.04]}
          rotation={[0, 0, side * 0.1]}
          castShadow
        >
          <meshStandardMaterial color="#151517" roughness={0.94} metalness={0.05} />
        </RoundedBox>
      ))}

      <group position={[0, 0.25, 0.09 + explode * 0.38]}>
        <RoundedBox args={[0.98, 0.52, 0.04]} radius={0.02} smoothness={2}>
          <meshStandardMaterial color="#0A0A0B" roughness={0.2} metalness={0.8} />
        </RoundedBox>
        <mesh position={[0, 0, 0.023]}>
          <planeGeometry args={[0.9, 0.44]} />
          <meshStandardMaterial map={screenTex} emissive="#B6F33A" emissiveIntensity={0.22} roughness={0.2} />
        </mesh>
      </group>

      <group position={[0, 0.56, 0.09 + explode * 0.44]}>
        {[-0.3, -0.15, 0, 0.15, 0.3].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color={idx < 2 ? '#B6F33A' : idx < 4 ? '#1D6FE8' : '#FF4D2E'} />
          </mesh>
        ))}
      </group>

      <group position={[0, -0.26, 0.11 + explode * 0.5]}>
        {dialXs.map((x, idx) => (
          <group key={idx} position={[x, 0, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.13, 0.09, 20]} />
              <meshStandardMaterial
                color={idx === 0 ? '#1D6FE8' : idx === 1 ? '#B6F33A' : '#FF5B37'}
                metalness={0.82}
                roughness={0.22}
              />
            </mesh>
            <mesh position={[0, 0, 0.05]}>
              <cylinderGeometry args={[0.075, 0.075, 0.02, 18]} />
              <meshStandardMaterial color="#18191D" metalness={0.75} roughness={0.3} />
            </mesh>
          </group>
        ))}
      </group>

      <mesh position={[0, 0, -0.24 - explode * 0.5]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.34, 0.32, 24]} />
        <meshStandardMaterial color="#C8A24E" metalness={0.92} roughness={0.2} />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 17. ZERO-LAP HELMET — Woven carbon aero shell + mirror cobalt visor        */
/* -------------------------------------------------------------------------- */
export const ZeroLapHelmetMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const carbonPBR = useMemo(() => getCarbonTwillPBR(), [])

  return (
    <group position={[0, 0.06, 0]}>
      <mesh position={[0, 0.1 + explode * 0.32, 0]} scale={[1.0, 0.96, 1.24]} castShadow receiveShadow>
        <sphereGeometry args={[0.92, 48, 40]} />
        <meshPhysicalMaterial
          map={carbonPBR.map}
          normalMap={carbonPBR.normalMap}
          roughnessMap={carbonPBR.roughnessMap}
          roughness={0.22}
          metalness={0.42}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      <mesh position={[0, 0.12 + explode * 0.28, 0.2 + explode * 0.45]} scale={[1.02, 0.46, 1.18]} castShadow>
        <cylinderGeometry args={[0.92, 0.88, 0.78, 40, 1, true, -Math.PI * 0.36, Math.PI * 0.72]} />
        <meshPhysicalMaterial
          color="#0D63D4"
          metalness={0.98}
          roughness={0.06}
          clearcoat={1}
          side={THREE.DoubleSide}
        />
      </mesh>

      <RoundedBox
        args={[0.88, 0.12, 0.44]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.56 + explode * 0.58, -0.82]}
        rotation={[0.25, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#B6F33A" metalness={0.45} roughness={0.22} />
      </RoundedBox>

      <RoundedBox
        args={[0.86, 0.32, 0.48]}
        radius={0.08}
        smoothness={3}
        position={[0, -0.34 - explode * 0.16, 0.72]}
        castShadow
      >
        <meshStandardMaterial
          map={carbonPBR.map}
          normalMap={carbonPBR.normalMap}
          roughness={0.35}
          metalness={0.3}
        />
      </RoundedBox>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 18. PARTICIPATION TROPHY 2.0 — 24K Chalice + travertine "0TH PLACE" plinth */
/* -------------------------------------------------------------------------- */
export const ParticipationTrophyMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const plaqueTex = useMemo(() => getTrophyPlaqueTexture(), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const cupProfile = useMemo(
    () => [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.45, 0),
      new THREE.Vector2(0.45, 0.08),
      new THREE.Vector2(0.18, 0.22),
      new THREE.Vector2(0.15, 0.64),
      new THREE.Vector2(0.58, 1.08),
      new THREE.Vector2(0.68, 1.48),
      new THREE.Vector2(0.01, 1.48)
    ],
    []
  )

  return (
    <group position={[0, -0.88, 0]}>
      <mesh position={[0, 0.42 + explode * 0.42, 0]} castShadow receiveShadow>
        <latheGeometry args={[cupProfile, 48]} />
        <meshPhysicalMaterial
          color="#DFB858"
          metalness={0.98}
          roughness={0.12}
          clearcoat={0.6}
        />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * (0.48 + explode * 0.32), 1.54 + explode * 0.42, 0]}
          rotation={[0, side > 0 ? 0 : Math.PI, -Math.PI * 0.55]}
          castShadow
        >
          <torusGeometry args={[0.29, 0.042, 16, 36, Math.PI * 1.1]} />
          <meshStandardMaterial color="#E5C572" metalness={0.96} roughness={0.15} />
        </mesh>
      ))}

      <RoundedBox
        args={[1.18, 0.44, 1.18]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.2 - explode * 0.28, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          color="#262523"
          roughness={0.55}
          metalness={0.12}
        />
      </RoundedBox>

      <mesh position={[0, 0.2 - explode * 0.28, 0.6]} castShadow>
        <planeGeometry args={[0.96, 0.34]} />
        <meshStandardMaterial map={plaqueTex} metalness={0.75} roughness={0.28} />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 19. PREMIUM AIR™ — Lei Yang Sculptural Faceted Crystal Flacon & Chrome Rim */
/* -------------------------------------------------------------------------- */
export const PremiumAirMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#DDE2E8'), [])
  const labelTex = useMemo(() => getTypographicLabelTexture('PREMIUM AIR™', '0.00 BAR', false), [])
  const gaugeTex = useMemo(() => getPressureGaugeTexture(), [])

  // Faceted octagonal crystal bottle profile
  const outerFlaconGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.92),
      new THREE.Vector2(0.42, -0.92),
      new THREE.Vector2(0.68, -0.7),
      new THREE.Vector2(0.72, 0.35),
      new THREE.Vector2(0.54, 0.62),
      new THREE.Vector2(0.24, 0.72),
      new THREE.Vector2(0.24, 0.9),
      new THREE.Vector2(0.0, 0.9)
    ]
    return new THREE.LatheGeometry(pts, 8) // 8 architectural crystal facets matching reference!
  }, [])

  // Heavy glass wall thickness inner void showing optical double-wall refraction
  const innerChamberGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.48, -0.52),
      new THREE.Vector2(0.52, 0.28),
      new THREE.Vector2(0.28, 0.52),
      new THREE.Vector2(0.14, 0.62),
      new THREE.Vector2(0.0, 0.62)
    ]
    return new THREE.LatheGeometry(pts, 8)
  }, [])

  const { bodyEdges, capGeo, capEdges } = useMemo(() => {
    const cGeo = new THREE.CylinderGeometry(0.35, 0.28, 0.44, 8)
    return {
      bodyEdges: new THREE.EdgesGeometry(outerFlaconGeo, 34),
      capGeo: cGeo,
      capEdges: new THREE.EdgesGeometry(cGeo, 34)
    }
  }, [outerFlaconGeo])

  return (
    <group position={[0, -0.05, 0]} rotation={[0.1, 0.4, 0]}>
      {/* Outer Heavy Faceted Crystal Flacon Body — Sparkling Specular Glass on Dark Rooms */}
      <mesh geometry={outerFlaconGeo} castShadow>
        <meshPhysicalMaterial
          color="#EAF6FF"
          transparent
          opacity={0.28}
          ior={1.62}
          roughness={0.03}
          metalness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.02}
          reflectivity={1}
          envMapIntensity={2.8}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={bodyEdges}>
        <lineBasicMaterial color="#FFFFFF" transparent opacity={0.48} />
      </lineSegments>

      {/* Inner Suspended Air Chamber Wall for Double-Wall Crystal Thickness */}
      <mesh geometry={innerChamberGeo}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.22}
          ior={1.45}
          roughness={0.04}
          envMapIntensity={2.2}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Mirror-Chrome Machined Collar Ring with Engraved Typography */}
      <group position={[0, 0.8 + explode * 0.24, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.255, 0.255, 0.16, 40]} />
          <meshStandardMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            color="#EAEEF3"
            metalness={0.96}
            roughness={0.12}
            envMapIntensity={2.2}
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.26, 0.26, 0.11, 40, 1, true, -0.9, 1.8]} />
          <meshStandardMaterial map={labelTex} metalness={0.55} roughness={0.25} />
        </mesh>
      </group>

      {/* Faceted Octagonal Architectural Crystal Stopper Cap */}
      <group position={[0, 1.18 + explode * 0.64, 0]}>
        <mesh geometry={capGeo} castShadow>
          <meshPhysicalMaterial
            color="#F0F8FF"
            transparent
            opacity={0.34}
            ior={1.64}
            roughness={0.02}
            metalness={0.14}
            clearcoat={1}
            envMapIntensity={2.8}
            depthWrite={false}
          />
        </mesh>
        <lineSegments geometry={capEdges}>
          <lineBasicMaterial color="#FFFFFF" transparent opacity={0.52} />
        </lineSegments>
        {/* Top Micro Pressure Seal Disc (0.00 BAR) */}
        <mesh position={[0, 0.225, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.22, 32]} />
          <meshStandardMaterial map={gaugeTex} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 20. INVISIBLE™ UMBRELLA — 12 geodesic crystal ribs + Acid Lime ring + oak  */
/* -------------------------------------------------------------------------- */
export const AtelierInvisibleUmbrellaMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const oakPBR = useMemo(() => getWalnutWoodPBR(), [])

  const { ribs, spreaders, scallops } = useMemo(() => {
    const rList: THREE.TubeGeometry[] = []
    const sList: THREE.TubeGeometry[] = []
    const cList: THREE.TubeGeometry[] = []
    const tips: THREE.Vector3[] = []

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      const tip = new THREE.Vector3(Math.cos(a) * 1.24, 0.34, Math.sin(a) * 1.24)
      tips.push(tip)

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0.98, 0),
        new THREE.Vector3(Math.cos(a) * 0.72, 0.88, Math.sin(a) * 0.72),
        tip
      )
      rList.push(new THREE.TubeGeometry(curve, 22, 0.014, 10, false))

      const spreaderCurve = new THREE.LineCurve3(
        new THREE.Vector3(Math.cos(a) * 0.04, 0.44, Math.sin(a) * 0.04),
        new THREE.Vector3(Math.cos(a) * 0.62, 0.8, Math.sin(a) * 0.62)
      )
      sList.push(new THREE.TubeGeometry(spreaderCurve, 4, 0.01, 8, false))
    }

    for (let i = 0; i < 12; i++) {
      const p1 = tips[i]
      const p2 = tips[(i + 1) % 12]
      const midA = ((i + 0.5) / 12) * Math.PI * 2
      const mid = new THREE.Vector3(Math.cos(midA) * 1.12, 0.4, Math.sin(midA) * 1.12)
      cList.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p1, mid, p2), 10, 0.011, 8, false))
    }

    return { ribs: rList, spreaders: sList, scallops: cList }
  }, [])

  return (
    <group rotation={[0.16, 0.22, -0.14]} position={[0, -0.06, 0]}>
      {/* Matte Carbon Shaft */}
      <mesh castShadow>
        <cylinderGeometry args={[0.03, 0.03, 2.35, 20]} />
        <meshStandardMaterial color="#25272C" metalness={0.65} roughness={0.32} />
      </mesh>

      {/* Top Anodized Ferrule Cone */}
      <mesh position={[0, 1.22 + explode * 0.24, 0]}>
        <coneGeometry args={[0.04, 0.18, 20]} />
        <meshStandardMaterial color="#2D2F35" roughness={0.42} metalness={0.35} />
      </mesh>

      {/* Luminous Acid Lime Sliding Tension Ring + Brushed Brass Sleeve */}
      <mesh position={[0, 0.44 + explode * 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.068, 0.018, 12, 28]} />
        <meshBasicMaterial color="#B6F33A" />
      </mesh>
      <mesh position={[0, 0.44 + explode * 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.046, 0.046, 0.09, 20]} />
        <meshStandardMaterial color="#C8A24E" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* 12 Crystal-Clear Ribs + Spreaders + Acid Lime Crown Wire Ring */}
      <group position={[0, explode * 0.26, 0]}>
        <mesh position={[0, 0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.075, 0.012, 10, 28]} />
          <meshBasicMaterial color="#B6F33A" />
        </mesh>
        {ribs.map((geo, idx) => (
          <mesh key={`ar-${idx}`} geometry={geo} castShadow>
            <meshPhysicalMaterial
              color="#EAF6FF"
              transparent
              opacity={0.52}
              roughness={0.04}
              metalness={0.14}
              ior={1.52}
              clearcoat={1}
              envMapIntensity={2.8}
              depthWrite={false}
            />
          </mesh>
        ))}
        {spreaders.map((geo, idx) => (
          <mesh key={`as-${idx}`} geometry={geo}>
            <meshPhysicalMaterial
              color="#DCF2FF"
              transparent
              opacity={0.42}
              roughness={0.05}
              ior={1.5}
              envMapIntensity={2.4}
              depthWrite={false}
            />
          </mesh>
        ))}
        {scallops.map((geo, idx) => (
          <mesh key={`ac-${idx}`} geometry={geo}>
            <meshPhysicalMaterial
              color="#F2FAFF"
              transparent
              opacity={0.46}
              roughness={0.04}
              ior={1.52}
              envMapIntensity={2.8}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* Turned Ebonized Oak J-Handle */}
      <group position={[0, -1.16 - explode * 0.24, 0]}>
        <mesh position={[0, -0.02, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.052, 0.32, 20]} />
          <meshStandardMaterial map={oakPBR.map} normalMap={oakPBR.normalMap} color="#3D2B1F" roughness={0.46} />
        </mesh>
        <mesh position={[0.15, -0.18, 0]} rotation={[0, 0, Math.PI]} castShadow>
          <torusGeometry args={[0.15, 0.052, 16, 32, Math.PI]} />
          <meshStandardMaterial map={oakPBR.map} normalMap={oakPBR.normalMap} color="#3D2B1F" roughness={0.46} />
        </mesh>
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 21. GOLDEN ICE™ — Solid 24K brushed bullion cubes on frosted quartz coaster*/
/* -------------------------------------------------------------------------- */
export const GoldenIceMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const goldPBR = useMemo(() => getAnisotropicMetalPBR('#DFB858'), [])

  return (
    <group>
      <RoundedBox
        args={[0.94, 0.94, 0.94]}
        radius={0.11}
        smoothness={4}
        position={[-0.36 - explode * 0.22, 0.22 + explode * 0.34, 0.14]}
        rotation={[0.38, 0.52, -0.18]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={goldPBR.map}
          normalMap={goldPBR.normalMap}
          roughnessMap={goldPBR.roughnessMap}
          metalness={0.98}
          roughness={0.14}
          clearcoat={0.7}
        />
      </RoundedBox>

      <RoundedBox
        args={[0.78, 0.78, 0.78]}
        radius={0.09}
        smoothness={4}
        position={[0.56 + explode * 0.28, -0.02 + explode * 0.18, -0.18]}
        rotation={[-0.28, -0.45, 0.32]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={goldPBR.map}
          normalMap={goldPBR.normalMap}
          color="#C89E42"
          metalness={0.97}
          roughness={0.16}
        />
      </RoundedBox>

      <mesh position={[0, -0.68 - explode * 0.32, 0]} receiveShadow>
        <cylinderGeometry args={[1.28, 1.32, 0.14, 48]} />
        <meshPhysicalMaterial
          color="#EAF6FF"
          transparent
          opacity={0.36}
          roughness={0.18}
          ior={1.48}
          envMapIntensity={2.2}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 22. THE NEVERBOOK™ — Linen hardcover monolith permanently sealed shut      */
/* -------------------------------------------------------------------------- */
export const NeverbookMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const linenPBR = useMemo(() => getBookLinenPBR(), [])
  const labelTex = useMemo(() => getTypographicLabelTexture('THE NEVERBOOK™', 'Zero Pages • Zero Ideas', true), [])

  return (
    <group rotation={[0.42, -0.45, 0.1]}>
      <RoundedBox
        args={[1.55, 2.05, 0.32]}
        radius={0.04}
        smoothness={4}
        position={[0, 0, explode * 0.22]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={linenPBR.map}
          normalMap={linenPBR.normalMap}
          roughnessMap={linenPBR.roughnessMap}
          color="#232220"
          roughness={0.88}
        />
      </RoundedBox>

      <RoundedBox
        args={[0.14, 2.06, 0.34]}
        radius={0.02}
        smoothness={3}
        position={[0.74 + explode * 0.28, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#B6F33A" roughness={0.3} metalness={0.35} />
      </RoundedBox>

      <mesh position={[-0.08, 0.16, 0.165 + explode * 0.26]}>
        <planeGeometry args={[1.08, 0.56]} />
        <meshStandardMaterial map={labelTex} roughness={0.45} />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 23. NOTHING™ BOX — Precision-milled obsidian vessel + wireframe core       */
/* -------------------------------------------------------------------------- */
export const NothingBoxMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const basaltPBR = useMemo(() => getBasaltPBR(), [])
  const labelTex = useMemo(() => getTypographicLabelTexture('NOTHING™ BOX', '100% Certified Space', true), [])

  return (
    <group>
      <RoundedBox
        args={[1.52, 0.18, 1.52]}
        radius={0.03}
        smoothness={3}
        position={[0, 0.72 + explode * 0.68, 0]}
        castShadow
      >
        <meshStandardMaterial
          map={basaltPBR.map}
          normalMap={basaltPBR.normalMap}
          roughnessMap={basaltPBR.roughnessMap}
          roughness={0.62}
          metalness={0.22}
        />
      </RoundedBox>

      <mesh position={[0, 0.08 + explode * 0.14, 0]}>
        <boxGeometry args={[0.92, 0.92, 0.92]} />
        <meshBasicMaterial color="#B6F33A" wireframe />
      </mesh>

      <RoundedBox
        args={[1.48, 1.24, 1.48]}
        radius={0.04}
        smoothness={3}
        position={[0, -0.04 - explode * 0.25, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={basaltPBR.map}
          normalMap={basaltPBR.normalMap}
          roughnessMap={basaltPBR.roughnessMap}
          roughness={0.68}
          metalness={0.18}
        />
      </RoundedBox>

      <mesh position={[0, -0.04 - explode * 0.25, 0.75]}>
        <planeGeometry args={[1.05, 0.54]} />
        <meshStandardMaterial map={labelTex} roughness={0.4} />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 24. THE PET ROCK™ — Sculpted pitted basalt boulder + brass collar on bed   */
/* -------------------------------------------------------------------------- */
export const PetRockMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getBasaltPBR(), [])
  const travPBR = useMemo(() => getTravertinePBR(), [])

  const boulderGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.86, 3)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i)
      const vy = pos.getY(i)
      const vz = pos.getZ(i)
      const n =
        1 +
        Math.sin(vx * 3.1 + vy * 2.4) * 0.09 +
        Math.cos(vz * 3.7 - vx * 1.9) * 0.07
      pos.setXYZ(i, vx * n * 1.14, vy * n * 0.82, vz * n * 0.96)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <group>
      <mesh
        geometry={boulderGeo}
        position={[0, 0.16 + explode * 0.42, 0]}
        rotation={[0.16, 0.55, 0.08]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={stonePBR.map}
          normalMap={stonePBR.normalMap}
          normalScale={new THREE.Vector2(1.0, 1.0)}
          roughnessMap={stonePBR.roughnessMap}
          color="#64615B"
          roughness={0.9}
          metalness={0.04}
          envMapIntensity={0.75}
        />
      </mesh>

      {/* Engraved Brass Identification Collar Plaque */}
      <mesh position={[0, 0.06 + explode * 0.44, 0.82]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.16, 0.04]} />
        <meshStandardMaterial color="#DFB858" metalness={0.94} roughness={0.2} />
      </mesh>

      {/* Chestnut Saddle Leather Nest */}
      <mesh position={[0, -0.6 - explode * 0.14, 0]} receiveShadow>
        <cylinderGeometry args={[1.04, 1.12, 0.16, 40]} />
        <meshStandardMaterial color="#583623" roughness={0.76} />
      </mesh>

      <RoundedBox
        args={[2.35, 0.24, 1.65]}
        radius={0.03}
        smoothness={3}
        position={[0, -0.82 - explode * 0.44, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          map={travPBR.map}
          normalMap={travPBR.normalMap}
          roughness={0.78}
        />
      </RoundedBox>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 25. SILENT™ VINYL — 180g zero-groove LP + machined brass stabilizer weight */
/* -------------------------------------------------------------------------- */
export const SilentVinylMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const discRef = useRef<THREE.Group>(null)
  const vinylTex = useMemo(() => getVinylGrooveTexture(), [])
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#B8BCC4'), [])

  useFrame((_, delta) => {
    if (discRef.current) {
      discRef.current.rotation.y += delta * 0.42
    }
  })

  return (
    <group rotation={[0.45, 0, 0]}>
      <group ref={discRef} position={[0, 0.08 + explode * 0.26, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.28, 1.28, 0.045, 64]} />
          <meshPhysicalMaterial
            map={vinylTex}
            color="#0B0C0E"
            roughness={0.34}
            metalness={0.22}
            clearcoat={0.25}
            clearcoatRoughness={0.24}
            envMapIntensity={0.48}
          />
        </mesh>
        <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.42, 40]} />
          <meshStandardMaterial map={vinylTex} roughness={0.55} />
        </mesh>
      </group>

      <mesh position={[0, 0.24 + explode * 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.24, 32]} />
        <meshStandardMaterial color="#C8A24E" metalness={0.94} roughness={0.2} />
      </mesh>

      <mesh position={[0, -0.14 - explode * 0.32, 0]} receiveShadow>
        <cylinderGeometry args={[1.36, 1.38, 0.16, 64]} />
        <meshStandardMaterial
          map={metalPBR.map}
          normalMap={metalPBR.normalMap}
          roughnessMap={metalPBR.roughnessMap}
          color="#9DA2AB"
          metalness={0.86}
          roughness={0.34}
          envMapIntensity={1.3}
        />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 26. CRYSTAL™ ANVIL — Full refractive lead-crystal blacksmith anvil         */
/* -------------------------------------------------------------------------- */
export const CrystalAnvilMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const { crownGeo, crownEdges } = useMemo(() => {
    // Seamless monolithic blacksmith silhouette with clean tapered horn & facet edge highlights
    const s = new THREE.Shape()
    s.moveTo(-0.82, 0.22)
    s.lineTo(0.45, 0.22)
    s.lineTo(1.22, 0.08)
    s.lineTo(0.42, -0.16)
    s.lineTo(-0.78, -0.16)
    s.lineTo(-0.82, 0.22)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.66,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 2
    })
    g.center()
    return {
      crownGeo: g,
      crownEdges: new THREE.EdgesGeometry(g, 24)
    }
  }, [])

  return (
    <group position={[0, -0.1, 0]}>
      <group position={[0.08, 0.18 + explode * 0.32, 0]}>
        <mesh geometry={crownGeo} castShadow>
          <meshPhysicalMaterial
            color="#E8F6FF"
            transparent
            opacity={0.36}
            roughness={0.03}
            metalness={0.14}
            ior={1.64}
            clearcoat={1}
            envMapIntensity={2.8}
            depthWrite={false}
          />
        </mesh>
        <lineSegments geometry={crownEdges}>
          <lineBasicMaterial color="#FFFFFF" transparent opacity={0.45} />
        </lineSegments>
      </group>

      <mesh position={[-0.14, -0.2, 0]} castShadow>
        <boxGeometry args={[0.88, 0.36, 0.44]} />
        <meshPhysicalMaterial
          color="#E9F4FF"
          transparent
          opacity={0.34}
          roughness={0.04}
          metalness={0.12}
          ior={1.58}
          envMapIntensity={2.6}
          depthWrite={false}
        />
      </mesh>

      <RoundedBox
        args={[1.68, 0.24, 0.92]}
        radius={0.04}
        smoothness={3}
        position={[-0.04, -0.5 - explode * 0.35, 0]}
      >
        <meshPhysicalMaterial
          color="#F7FBFF"
          transparent
          opacity={0.4}
          roughness={0.05}
          ior={1.55}
          envMapIntensity={2.5}
          depthWrite={false}
        />
      </RoundedBox>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 27. UNWIRED™ HEADPHONES — Brushed titanium headband + zero-driver cans     */
/* -------------------------------------------------------------------------- */
export const UnwiredHeadphonesMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#D5D8DC'), [])

  return (
    <group position={[0, -0.05, 0]} rotation={[0.08, -0.24, 0]}>
      <mesh position={[0, 0.2 + explode * 0.32, 0]} castShadow>
        <torusGeometry args={[0.88, 0.075, 16, 48, Math.PI]} />
        <meshStandardMaterial
          map={metalPBR.map}
          normalMap={metalPBR.normalMap}
          roughnessMap={metalPBR.roughnessMap}
          metalness={0.92}
          roughness={0.22}
        />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={side} position={[side * (0.9 + explode * 0.42), -0.06, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.38, 0.34, 0.22, 32]} />
            <meshStandardMaterial color="#171717" roughness={0.35} metalness={0.65} />
          </mesh>
          <mesh position={[side * 0.115, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.26, 0.022, 12, 32]} />
            <meshBasicMaterial color="#B6F33A" />
          </mesh>
          <mesh position={[-side * 0.14, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.28, 0.11, 16, 32]} />
            <meshStandardMaterial color="#252528" roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 28. 24K™ PAPERCLIP — Oversized sculpted 24-karat gold office wire clip     */
/* -------------------------------------------------------------------------- */
export const Paperclip24kMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const walnutPBR = useMemo(() => getWalnutWoodPBR(), [])
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.36, -0.58, 0),
        new THREE.Vector3(-0.36, 0.72, 0.02),
        new THREE.Vector3(0, 1.04, 0.04),
        new THREE.Vector3(0.36, 0.72, 0.02),
        new THREE.Vector3(0.36, -0.82, 0),
        new THREE.Vector3(0, -1.1, -0.03),
        new THREE.Vector3(-0.24, -0.8, -0.02),
        new THREE.Vector3(-0.24, 0.52, -0.01),
        new THREE.Vector3(0, 0.74, 0),
        new THREE.Vector3(0.2, 0.52, 0.01),
        new THREE.Vector3(0.2, -0.45, 0.02)
      ]),
    []
  )

  return (
    <group rotation={[0.24, 0.42, 0.18]}>
      <mesh position={[0, explode * 0.25, 0]} castShadow>
        <tubeGeometry args={[curve, 96, 0.078, 20, false]} />
        <meshPhysicalMaterial
          color="#E5BF5B"
          metalness={0.99}
          roughness={0.08}
          clearcoat={0.8}
        />
      </mesh>

      <RoundedBox
        args={[1.52, 2.25, 0.12]}
        radius={0.03}
        smoothness={3}
        position={[0, -0.05 - explode * 0.28, -0.28 - explode * 0.25]}
        receiveShadow
      >
        <meshStandardMaterial
          map={walnutPBR.map}
          normalMap={walnutPBR.normalMap}
          roughness={0.48}
        />
      </RoundedBox>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 29. AERO™ SPOILER BOOKEND — Autoclave carbon rear wing + swan-neck pylons   */
/* -------------------------------------------------------------------------- */
export const AeroSpoilerBookendMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const carbonPBR = useMemo(() => getCarbonTwillPBR(), [])
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const metalPBR = useMemo(() => getAnisotropicMetalPBR('#A5ABB5'), [])

  const wingFoilGeo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.34, 0.04)
    s.quadraticCurveTo(0.0, -0.08, 0.36, 0.12)
    s.quadraticCurveTo(0.02, 0.05, -0.34, 0.04)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 2.32,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 2
    })
    g.rotateY(Math.PI / 2)
    g.center()
    return g
  }, [])

  return (
    <group rotation={[0.08, -0.36, 0]}>
      {/* Main Carbon Foil & Upper DRS Flap */}
      <group position={[0, 0.38 + explode * 0.42, 0]}>
        <mesh geometry={wingFoilGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={carbonPBR.map}
            normalMap={carbonPBR.normalMap}
            roughnessMap={carbonPBR.roughnessMap}
            color="#2E323A"
            roughness={0.36}
            metalness={0.3}
            clearcoat={0.55}
            envMapIntensity={0.75}
          />
        </mesh>
        <mesh geometry={wingFoilGeo} position={[0, 0.22 + explode * 0.18, 0.2]} rotation={[0.38, 0, 0]} scale={[0.98, 0.72, 0.65]} castShadow>
          <meshPhysicalMaterial
            map={carbonPBR.map}
            normalMap={carbonPBR.normalMap}
            color="#2E323A"
            roughness={0.36}
            metalness={0.3}
            clearcoat={0.55}
            envMapIntensity={0.75}
          />
        </mesh>

        {/* Twin Endplates with Acid Lime Strake Strip */}
        {[-1.2, 1.2].map((x, idx) => (
          <group key={idx} position={[x + Math.sign(x) * explode * 0.3, 0.06, 0.04]}>
            <RoundedBox args={[0.06, 0.74, 0.88]} radius={0.02} smoothness={2} castShadow>
              <meshStandardMaterial color="#1C1E23" roughness={0.45} metalness={0.35} />
            </RoundedBox>
            <mesh position={[Math.sign(x) * 0.032, 0, 0]}>
              <boxGeometry args={[0.012, 0.66, 0.055]} />
              <meshBasicMaterial color="#B6F33A" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Dual Machined Aluminum Swan-Neck Pylons */}
      {[-0.44, 0.44].map((x, idx) => (
        <RoundedBox
          key={idx}
          args={[0.085, 0.86, 0.22]}
          radius={0.02}
          position={[x, -0.14 + explode * 0.12, -0.02]}
          castShadow
        >
          <meshStandardMaterial
            map={metalPBR.map}
            normalMap={metalPBR.normalMap}
            roughnessMap={metalPBR.roughnessMap}
            metalness={0.88}
            roughness={0.24}
          />
        </RoundedBox>
      ))}

      {/* Honed Roman Travertine Base */}
      <RoundedBox
        args={[2.4, 0.26, 1.38]}
        radius={0.025}
        smoothness={3}
        position={[0, -0.7 - explode * 0.34, 0]}
        receiveShadow
      >
        <meshStandardMaterial map={stonePBR.map} normalMap={stonePBR.normalMap} roughness={0.8} />
      </RoundedBox>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/* 30. INKLESS™ FOUNTAIN PEN — Unsplit 24K gold nib + dry crystal inkwell     */
/* -------------------------------------------------------------------------- */
export const InklessFountainPenMesh: React.FC<NewMeshProps> = ({ explode = 0 }) => {
  const stonePBR = useMemo(() => getTravertinePBR(), [])
  const brassPBR = useMemo(() => getAnisotropicMetalPBR('#DFB858'), [])

  return (
    <group rotation={[0.14, -0.32, 0]}>
      {/* Classical Cigar Barrel Resting Angled Atop Dry Inkwell */}
      <group position={[0.06, 0.26 + explode * 0.42, 0.04]} rotation={[0.1, 0.18, -0.46]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.115, 0.1, 1.56, 36]} />
          <meshPhysicalMaterial color="#16171A" roughness={0.12} metalness={0.22} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.78, 0]} castShadow>
          <sphereGeometry args={[0.115, 24, 24]} />
          <meshPhysicalMaterial color="#16171A" roughness={0.12} clearcoat={1} />
        </mesh>
        {/* Champagne Gold Center Trim Ring & Pocket Clip */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.122, 0.122, 0.075, 36]} />
          <meshStandardMaterial map={brassPBR.map} normalMap={brassPBR.normalMap} color="#DFB858" metalness={0.96} roughness={0.18} />
        </mesh>
        <mesh position={[0.125, 0.48, 0]} castShadow>
          <boxGeometry args={[0.025, 0.56, 0.045]} />
          <meshStandardMaterial color="#DFB858" metalness={0.96} roughness={0.18} />
        </mesh>
        {/* Solid Unsplit 24K Gold Nib Cone */}
        <mesh position={[0, -0.94, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.098, 0.34, 24]} />
          <meshStandardMaterial color="#DFB858" metalness={0.98} roughness={0.12} />
        </mesh>
      </group>

      {/* Dry Optical Lead-Crystal Inkwell Rest */}
      <group position={[0, -0.36 - explode * 0.12, 0]}>
        <RoundedBox args={[1.38, 0.52, 1.12]} radius={0.06} smoothness={3} castShadow>
          <meshPhysicalMaterial
            color="#EAF6FF"
            transparent
            opacity={0.34}
            ior={1.6}
            roughness={0.04}
            clearcoat={1}
            envMapIntensity={2.6}
            depthWrite={false}
          />
        </RoundedBox>
        <mesh position={[0, 0.27, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.08, 32]} />
          <meshStandardMaterial color="#DFB858" metalness={0.94} roughness={0.2} />
        </mesh>
      </group>

      {/* Honed Travertine Base */}
      <RoundedBox
        args={[2.35, 0.24, 1.65]}
        radius={0.025}
        smoothness={3}
        position={[0, -0.78 - explode * 0.34, 0]}
        receiveShadow
      >
        <meshStandardMaterial map={stonePBR.map} normalMap={stonePBR.normalMap} roughness={0.8} />
      </RoundedBox>
    </group>
  )
}
