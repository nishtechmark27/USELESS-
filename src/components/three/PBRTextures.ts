import * as THREE from 'three'

export interface PBRTextureSet {
  map: THREE.CanvasTexture
  normalMap: THREE.CanvasTexture
  roughnessMap: THREE.CanvasTexture
}

const texCache = new Map<string, THREE.CanvasTexture>()
const pbrCache = new Map<string, PBRTextureSet>()

function hash2D(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function buildNormalCanvas(heightData: Float32Array, w: number, h: number, strength = 2.6): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(w, h)
  const d = img.data

  for (let y = 0; y < h; y++) {
    const ym = (y - 1 + h) % h
    const yp = (y + 1) % h
    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w
      const xp = (x + 1) % w
      const dx = (heightData[y * w + xp] - heightData[y * w + xm]) * strength
      const dy = (heightData[yp * w + x] - heightData[ym * w + x]) * strength
      const nx = -dx
      const ny = -dy
      const nz = 1.0
      const len = Math.hypot(nx, ny, nz) || 1
      const idx = (y * w + x) * 4
      d[idx] = Math.round(((nx / len) * 0.5 + 0.5) * 255)
      d[idx + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255)
      d[idx + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255)
      d[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return c
}

function makeCanvasTex(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.anisotropy = 8
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.needsUpdate = true
  return tex
}

/* 1. FORMULA FULL-WET TREAD PBR (1024x512) */
export function getWetTreadPBR(): PBRTextureSet {
  const key = 'wet-tread-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const w = 1024
  const h = 512
  const diffC = document.createElement('canvas')
  diffC.width = w
  diffC.height = h
  const diffCtx = diffC.getContext('2d')!

  const roughC = document.createElement('canvas')
  roughC.width = w
  roughC.height = h
  const roughCtx = roughC.getContext('2d')!

  diffCtx.fillStyle = '#23252A'
  diffCtx.fillRect(0, 0, w, h)
  roughCtx.fillStyle = '#B8B8B8'
  roughCtx.fillRect(0, 0, w, h)

  for (let i = 0; i < 18000; i++) {
    const px = Math.floor(hash2D(i, 1) * w)
    const py = Math.floor(hash2D(i, 2) * h)
    const dark = hash2D(i, 3) > 0.5
    diffCtx.fillStyle = dark ? 'rgba(10,11,13,0.45)' : 'rgba(56,59,66,0.22)'
    diffCtx.fillRect(px, py, 2, 2)
  }

  const carveGroove = (drawFn: (ctx: CanvasRenderingContext2D) => void, lineWidth: number) => {
    diffCtx.save()
    diffCtx.strokeStyle = '#0A0B0D'
    diffCtx.lineWidth = lineWidth
    diffCtx.lineCap = 'round'
    diffCtx.lineJoin = 'round'
    drawFn(diffCtx)
    diffCtx.restore()

    roughCtx.save()
    roughCtx.strokeStyle = '#EFEFEF'
    roughCtx.lineWidth = lineWidth + 2
    roughCtx.lineCap = 'round'
    roughCtx.lineJoin = 'round'
    drawFn(roughCtx)
    roughCtx.restore()
  }

  const waveY = (base: number, x: number, amp: number, freq: number) =>
    base + Math.sin((x / w) * Math.PI * 2 * freq) * amp

  ;[0.33, 0.44, 0.56, 0.67].forEach((ratio, idx) => {
    carveGroove((ctx) => {
      ctx.beginPath()
      for (let x = 0; x <= w; x += 4) {
        const y = waveY(h * ratio, x, idx === 1 || idx === 2 ? 9 : 5, 16)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }, 10)
  })

  const stepX = 32
  for (let x = -stepX; x < w + stepX; x += stepX) {
    carveGroove((ctx) => {
      ctx.beginPath()
      ctx.moveTo(x, h * 0.44)
      ctx.bezierCurveTo(x + 14, h * 0.3, x + 22, h * 0.16, x + 46, 0)
      ctx.stroke()
    }, 8)
    carveGroove((ctx) => {
      ctx.beginPath()
      ctx.moveTo(x, h * 0.56)
      ctx.bezierCurveTo(x + 14, h * 0.7, x + 22, h * 0.84, x + 46, h)
      ctx.stroke()
    }, 8)
    carveGroove((ctx) => {
      ctx.beginPath()
      ctx.moveTo(x, h * 0.44)
      ctx.lineTo(x + 16, h * 0.56)
      ctx.stroke()
    }, 6)
    carveGroove((ctx) => {
      ctx.beginPath()
      ctx.moveTo(x + 10, h * 0.14)
      ctx.lineTo(x + 26, h * 0.25)
      ctx.moveTo(x + 10, h * 0.86)
      ctx.lineTo(x + 26, h * 0.75)
      ctx.stroke()
    }, 4)
  }

  const imgData = diffCtx.getImageData(0, 0, w, h).data
  const heightArr = new Float32Array(w * h)
  for (let i = 0; i < w * h; i++) {
    heightArr[i] = imgData[i * 4] / 255
  }
  const normalC = buildNormalCanvas(heightArr, w, h, 3.8)

  const set: PBRTextureSet = {
    map: makeCanvasTex(diffC, 2, 1, true),
    normalMap: makeCanvasTex(normalC, 2, 1, false),
    roughnessMap: makeCanvasTex(roughC, 2, 1, false)
  }
  pbrCache.set(key, set)
  return set
}

/* 2. FULL WET SIDEWALL PBR (1024x1024) */
export function getWetSidewallPBR(): PBRTextureSet {
  const key = 'wet-sidewall-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 1024
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!

  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  const cx = s / 2
  const cy = s / 2

  ctx.fillStyle = '#181A1F'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#B8B8B8'
  rctx.fillRect(0, 0, s, s)

  for (let r = 270; r < 495; r += 4) {
    ctx.strokeStyle = r % 8 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.22)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.strokeStyle = '#0076EC'
  ctx.lineWidth = 34
  ctx.beginPath()
  ctx.arc(cx, cy, 392, 0.18, Math.PI - 0.18)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx, cy, 392, Math.PI + 0.18, Math.PI * 2 - 0.18)
  ctx.stroke()

  rctx.strokeStyle = '#555555'
  rctx.lineWidth = 34
  rctx.beginPath()
  rctx.arc(cx, cy, 392, 0.18, Math.PI - 0.18)
  rctx.stroke()
  rctx.beginPath()
  rctx.arc(cx, cy, 392, Math.PI + 0.18, Math.PI * 2 - 0.18)
  rctx.stroke()

  ;[0.12, Math.PI + 0.12].forEach((ang) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(ang)
    ctx.fillStyle = '#E5C634'
    ctx.fillRect(364, -7, 56, 14)
    ctx.restore()
  })

  const drawArcText = (text: string, radius: number, startAngle: number, color: string, size: number) => {
    ctx.save()
    ctx.fillStyle = color
    ctx.font = `900 ${size}px "Space Grotesk", "Arial Black", sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const step = 0.088
    for (let i = 0; i < text.length; i++) {
      const a = startAngle + i * step
      ctx.save()
      ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius)
      ctx.rotate(a + Math.PI / 2)
      ctx.fillText(text[i], 0, 0)
      ctx.restore()
    }
    ctx.restore()
  }

  drawArcText('USELESS  P-ZERO', 392, -Math.PI * 0.65, '#FFFFFF', 25)
  drawArcText('FULL WET COMPOUND', 392, Math.PI * 0.34, '#FFFFFF', 25)
  drawArcText('305/670-18 • 0% TRACK MILEAGE', 325, -Math.PI * 0.32, '#9CA3AF', 14)

  const heightArr = new Float32Array(s * s)
  const img = ctx.getImageData(0, 0, s, s).data
  for (let i = 0; i < s * s; i++) heightArr[i] = img[i * 4] / 255
  const normalC = buildNormalCanvas(heightArr, s, s, 2.0)

  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 1, 1, true),
    normalMap: makeCanvasTex(normalC, 1, 1, false),
    roughnessMap: makeCanvasTex(rc, 1, 1, false)
  }
  pbrCache.set(key, set)
  return set
}

/* 3. KILN-FIRED SCORCHED CLAY BRICK PBR (1024x512 seamless) */
export function getKilnBrickPBR(): PBRTextureSet {
  const key = 'kiln-brick-pbr-v2'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const w = 1024
  const h = 512
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!

  const rc = document.createElement('canvas')
  rc.width = w
  rc.height = h
  const rctx = rc.getContext('2d')!

  const grad = ctx.createLinearGradient(0, h, 0, 0)
  grad.addColorStop(0, '#7E5E49')
  grad.addColorStop(0.5, '#4F3B2F')
  grad.addColorStop(0.84, '#241F1E')
  grad.addColorStop(1, '#191615')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  for (let x = 0; x < w; x += 4) {
    const blush = Math.sin((x / w) * Math.PI * 2) * 0.5 + 0.5
    ctx.fillStyle = `rgba(18, 15, 14, ${blush * 0.32})`
    ctx.fillRect(x, 0, 4, h)
  }

  rctx.fillStyle = '#DEDEDE'
  rctx.fillRect(0, 0, w, h)

  const heightArr = new Float32Array(w * h)
  heightArr.fill(0.75)

  for (let i = 0; i < 24000; i++) {
    const px = Math.floor(hash2D(i, 11) * w)
    const py = Math.floor(hash2D(i, 12) * h)
    const size = 1 + Math.floor(hash2D(i, 13) * 4)
    const isPit = hash2D(i, 14) > 0.72
    if (isPit) {
      ctx.fillStyle = 'rgba(14,12,11,0.58)'
      ctx.fillRect(px, py, size + 1, size)
      rctx.fillStyle = '#F8F8F8'
      rctx.fillRect(px, py, size + 1, size)
      for (let dy = 0; dy < size && py + dy < h; dy++) {
        for (let dx = 0; dx < size + 1 && px + dx < w; dx++) {
          heightArr[(py + dy) * w + (px + dx)] = 0.2
        }
      }
    } else {
      ctx.fillStyle = hash2D(i, 15) > 0.5 ? 'rgba(155,118,95,0.22)' : 'rgba(30,24,22,0.26)'
      ctx.fillRect(px, py, size, size)
      heightArr[py * w + px] = 0.88
    }
  }

  const normalC = buildNormalCanvas(heightArr, w, h, 3.2)
  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 1, 1, true),
    normalMap: makeCanvasTex(normalC, 1, 1, false),
    roughnessMap: makeCanvasTex(rc, 1, 1, false)
  }
  pbrCache.set(key, set)
  return set
}

/* 4. TRAVERTINE LIMESTONE SLAB PBR (512x512 seamless) */
export function getTravertinePBR(): PBRTextureSet {
  const key = 'travertine-pbr-v2'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = '#E5DCCA'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#C9C9C9'
  rctx.fillRect(0, 0, s, s)

  const heightArr = new Float32Array(s * s)
  heightArr.fill(0.8)

  for (let i = 0; i < 40; i++) {
    const y = Math.floor(hash2D(i, 19) * s)
    const bandH = 6 + Math.floor(hash2D(i, 20) * 18)
    ctx.fillStyle = i % 2 === 0 ? 'rgba(202,190,166,0.16)' : 'rgba(250,246,238,0.14)'
    ctx.fillRect(0, y, s, bandH)
  }

  for (let i = 0; i < 5500; i++) {
    const px = Math.floor(hash2D(i, 21) * s)
    const py = Math.floor(hash2D(i, 22) * s)
    const rw = 2 + Math.floor(hash2D(i, 23) * 9)
    const rh = 1 + Math.floor(hash2D(i, 24) * 3)
    const deep = hash2D(i, 25) > 0.78
    ctx.fillStyle = deep ? 'rgba(148,134,112,0.52)' : 'rgba(205,193,171,0.34)'
    ctx.fillRect(px, py, rw, rh)
    if (deep) {
      rctx.fillStyle = '#F2F2F2'
      rctx.fillRect(px, py, rw, rh)
      for (let dy = 0; dy < rh && py + dy < s; dy++) {
        for (let dx = 0; dx < rw && px + dx < s; dx++) {
          heightArr[(py + dy) * s + (px + dx)] = 0.28
        }
      }
    }
  }

  const normalC = buildNormalCanvas(heightArr, s, s, 2.2)
  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 1, 1, true),
    normalMap: makeCanvasTex(normalC, 1, 1, false),
    roughnessMap: makeCanvasTex(rc, 1, 1, false)
  }
  pbrCache.set(key, set)
  return set
}

/* 5. POROUS VOLCANIC BASALT PBR (512x512) */
export function getBasaltPBR(): PBRTextureSet {
  const key = 'basalt-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = '#202022'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#D4D4D4'
  rctx.fillRect(0, 0, s, s)

  const heightArr = new Float32Array(s * s)
  heightArr.fill(0.78)

  for (let i = 0; i < 9500; i++) {
    const px = Math.floor(hash2D(i, 31) * s)
    const py = Math.floor(hash2D(i, 32) * s)
    const r = 1 + Math.floor(hash2D(i, 33) * 3)
    const dark = hash2D(i, 34) > 0.35
    ctx.fillStyle = dark ? 'rgba(7,7,9,0.68)' : 'rgba(65,65,70,0.28)'
    ctx.fillRect(px, py, r, r)
    if (dark) {
      heightArr[py * s + px] = 0.18
    }
  }

  const normalC = buildNormalCanvas(heightArr, s, s, 3.0)
  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 1, 1, true),
    normalMap: makeCanvasTex(normalC, 1, 1, false),
    roughnessMap: makeCanvasTex(rc, 1, 1, false)
  }
  pbrCache.set(key, set)
  return set
}

/* 6. HERRINGBONE BRAIDED CABLE PBR (512x512) */
export function getBraidedCordPBR(): PBRTextureSet {
  const key = 'braided-cord-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = '#121213'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#C4C4C4'
  rctx.fillRect(0, 0, s, s)

  const heightArr = new Float32Array(s * s)
  heightArr.fill(0.45)

  const step = 16
  for (let i = -s; i < s * 2; i += step) {
    const isGold = ((i / step) % 4 + 4) % 4 === 0
    ctx.strokeStyle = isGold ? '#B69148' : '#29292B'
    ctx.lineWidth = isGold ? 4 : 6
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + s, s)
    ctx.stroke()

    ctx.strokeStyle = '#1F1F21'
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(i, s)
    ctx.lineTo(i + s, 0)
    ctx.stroke()

    if (isGold) {
      rctx.strokeStyle = '#606060'
      rctx.lineWidth = 4
      rctx.beginPath()
      rctx.moveTo(i, 0)
      rctx.lineTo(i + s, s)
      rctx.stroke()
    }
  }

  const data = ctx.getImageData(0, 0, s, s).data
  for (let i = 0; i < s * s; i++) heightArr[i] = data[i * 4] / 255
  const normalC = buildNormalCanvas(heightArr, s, s, 3.6)

  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 18, 2, true),
    normalMap: makeCanvasTex(normalC, 18, 2, false),
    roughnessMap: makeCanvasTex(rc, 18, 2, false)
  }
  pbrCache.set(key, set)
  return set
}

/* 7. WALNUT WOOD, LINEN BOOK, CARBON TWILL & BRUSHED METAL PBRs */
export function getWalnutWoodPBR(): PBRTextureSet {
  const key = 'walnut-wood-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = '#5B3923'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#7E7E7E'
  rctx.fillRect(0, 0, s, s)

  for (let y = 0; y < s; y++) {
    const wave = Math.sin(y * 0.08) * 18 + Math.sin(y * 0.25) * 6
    const dark = ((y + wave) % 24) < 9
    ctx.fillStyle = dark ? 'rgba(38,21,11,0.34)' : 'rgba(122,82,53,0.16)'
    ctx.fillRect(0, y, s, 2)
  }

  const data = ctx.getImageData(0, 0, s, s).data
  const heightArr = new Float32Array(s * s)
  for (let i = 0; i < s * s; i++) heightArr[i] = data[i * 4] / 255
  const normalC = buildNormalCanvas(heightArr, s, s, 2.0)

  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 1, 1, true),
    normalMap: makeCanvasTex(normalC, 1, 1, false),
    roughnessMap: makeCanvasTex(rc, 1, 1, false)
  }
  pbrCache.set(key, set)
  return set
}

export function getBookLinenPBR(): PBRTextureSet {
  const key = 'book-linen-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = '#B9AE9A'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#E4E4E4'
  rctx.fillRect(0, 0, s, s)

  for (let i = 0; i < s; i += 4) {
    ctx.fillStyle = i % 8 === 0 ? 'rgba(92,82,66,0.16)' : 'rgba(248,244,234,0.18)'
    ctx.fillRect(i, 0, 2, s)
    ctx.fillRect(0, i, s, 2)
  }

  const data = ctx.getImageData(0, 0, s, s).data
  const heightArr = new Float32Array(s * s)
  for (let i = 0; i < s * s; i++) heightArr[i] = data[i * 4] / 255
  const normalC = buildNormalCanvas(heightArr, s, s, 2.4)

  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 3, 3, true),
    normalMap: makeCanvasTex(normalC, 3, 3, false),
    roughnessMap: makeCanvasTex(rc, 3, 3, false)
  }
  pbrCache.set(key, set)
  return set
}

export function getAnisotropicMetalPBR(baseHex = '#B8BAC0'): PBRTextureSet {
  const key = `metal-pbr-${baseHex}`
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = baseHex
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#484848'
  rctx.fillRect(0, 0, s, s)

  for (let y = 0; y < s; y++) {
    const v = hash2D(y, 7)
    ctx.fillStyle = v > 0.5 ? `rgba(255,255,255,${v * 0.08})` : `rgba(0,0,0,${v * 0.1})`
    ctx.fillRect(0, y, s, 1)
    const rv = Math.round(52 + v * 50)
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`
    rctx.fillRect(0, y, s, 1)
  }

  const data = ctx.getImageData(0, 0, s, s).data
  const heightArr = new Float32Array(s * s)
  for (let i = 0; i < s * s; i++) heightArr[i] = data[i * 4] / 255
  const normalC = buildNormalCanvas(heightArr, s, s, 1.4)

  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 2, 2, true),
    normalMap: makeCanvasTex(normalC, 2, 2, false),
    roughnessMap: makeCanvasTex(rc, 2, 2, false)
  }
  pbrCache.set(key, set)
  return set
}

export function getCarbonTwillPBR(): PBRTextureSet {
  const key = 'carbon-twill-pbr'
  const cached = pbrCache.get(key)
  if (cached) return cached

  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s
  const ctx = c.getContext('2d')!
  const rc = document.createElement('canvas')
  rc.width = s
  rc.height = s
  const rctx = rc.getContext('2d')!

  ctx.fillStyle = '#121316'
  ctx.fillRect(0, 0, s, s)
  rctx.fillStyle = '#4A4A4A'
  rctx.fillRect(0, 0, s, s)

  const cell = 16
  for (let y = 0; y < s; y += cell) {
    for (let x = 0; x < s; x += cell) {
      const shift = ((y / cell) % 4) * cell
      const on = (((x + shift) / cell) % 2 + 2) % 2 === 0
      const g = ctx.createLinearGradient(x, y, x + cell, y + cell)
      if (on) {
        g.addColorStop(0, '#363A42')
        g.addColorStop(1, '#1B1D22')
      } else {
        g.addColorStop(0, '#101114')
        g.addColorStop(1, '#202227')
      }
      ctx.fillStyle = g
      ctx.fillRect(x, y, cell - 1, cell - 1)
      rctx.fillStyle = on ? '#383838' : '#707070'
      rctx.fillRect(x, y, cell - 1, cell - 1)
    }
  }

  const data = ctx.getImageData(0, 0, s, s).data
  const heightArr = new Float32Array(s * s)
  for (let i = 0; i < s * s; i++) heightArr[i] = data[i * 4] / 255
  const normalC = buildNormalCanvas(heightArr, s, s, 2.2)

  const set: PBRTextureSet = {
    map: makeCanvasTex(c, 4, 4, true),
    normalMap: makeCanvasTex(normalC, 4, 4, false),
    roughnessMap: makeCanvasTex(rc, 4, 4, false)
  }
  pbrCache.set(key, set)
  return set
}

export function getTypographicLabelTexture(
  title: string,
  subtitle: string,
  darkBg = false
): THREE.CanvasTexture {
  const key = `label-${title}-${subtitle}-${darkBg}`
  const cached = texCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = darkBg ? '#141414' : '#F4F1E8'
  ctx.fillRect(0, 0, 1024, 512)

  ctx.strokeStyle = darkBg ? '#B6F33A' : '#171717'
  ctx.lineWidth = 6
  ctx.strokeRect(24, 24, 976, 464)

  ctx.fillStyle = darkBg ? '#F4F1E8' : '#171717'
  ctx.font = 'bold 88px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('USELESS™', 512, 185)

  ctx.fillStyle = darkBg ? '#B6F33A' : '#171717'
  ctx.font = '600 42px sans-serif'
  ctx.fillText(title.toUpperCase(), 512, 285)

  ctx.fillStyle = '#8A8984'
  ctx.font = '32px sans-serif'
  ctx.fillText(subtitle.toUpperCase(), 512, 368)

  const tex = makeCanvasTex(canvas, 1, 1, true)
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  texCache.set(key, tex)
  return tex
}

export function getEngravedScissorsTexture(): THREE.CanvasTexture {
  const key = 'engraved-scissors-script'
  const cached = texCache.get(key)
  if (cached) return cached

  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 256
  const ctx = c.getContext('2d')!

  ctx.fillStyle = '#E6E9EE'
  ctx.fillRect(0, 0, 1024, 256)

  for (let y = 0; y < 256; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(180,190,200,0.12)'
    ctx.fillRect(0, y, 1024, 1)
  }

  ctx.fillStyle = '#707882'
  ctx.font = 'italic bold 66px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('USELESS  Atelier', 540, 128)

  ctx.strokeStyle = '#707882'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(170, 128, 48, 0, Math.PI * 2)
  ctx.stroke()
  ctx.font = 'bold 20px sans-serif'
  ctx.fillText('0.0°', 170, 128)

  const tex = makeCanvasTex(c, 1, 1, true)
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  texCache.set(key, tex)
  return tex
}

export function getPitwallScreenTexture(): THREE.CanvasTexture {
  const key = 'pitwall-screen-hd'
  const cached = texCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#090C10'
  ctx.fillRect(0, 0, 1024, 512)

  ctx.strokeStyle = '#B6F33A'
  ctx.lineWidth = 8
  ctx.strokeRect(20, 20, 984, 472)

  ctx.fillStyle = '#1D6FE8'
  ctx.fillRect(46, 48, 280, 64)
  ctx.fillStyle = '#F4F1E8'
  ctx.font = 'bold 34px monospace'
  ctx.fillText('STRAT: IDLE', 66, 92)

  ctx.fillStyle = '#B6F33A'
  ctx.font = 'bold 84px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('BOX FOR NOTHING', 512, 260)

  ctx.fillStyle = '#9A9B96'
  ctx.font = '38px monospace'
  ctx.fillText('GAP: +0.000s   •   RPM: 0000', 512, 355)

  ctx.fillStyle = '#FF5F38'
  ctx.fillText('DRINK CIRCUIT: DISCONNECTED', 512, 428)

  const tex = makeCanvasTex(canvas, 1, 1, true)
  texCache.set(key, tex)
  return tex
}

export function getPressureGaugeTexture(): THREE.CanvasTexture {
  const key = 'pressure-gauge-hd'
  const cached = texCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#F4F1E8'
  ctx.fillRect(0, 0, 512, 512)

  ctx.strokeStyle = '#171717'
  ctx.lineWidth = 14
  ctx.beginPath()
  ctx.arc(256, 256, 224, 0, Math.PI * 2)
  ctx.stroke()

  ctx.lineWidth = 5
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2
    ctx.beginPath()
    ctx.moveTo(256 + Math.cos(a) * 180, 256 + Math.sin(a) * 180)
    ctx.lineTo(256 + Math.cos(a) * 210, 256 + Math.sin(a) * 210)
    ctx.stroke()
  }

  ctx.strokeStyle = '#E04826'
  ctx.lineWidth = 9
  ctx.beginPath()
  ctx.moveTo(256, 256)
  ctx.lineTo(148, 364)
  ctx.stroke()

  ctx.fillStyle = '#171717'
  ctx.font = 'bold 52px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('0.00 BAR', 256, 216)
  ctx.font = '28px sans-serif'
  ctx.fillText('PURE NOTHING', 256, 376)

  const tex = makeCanvasTex(canvas, 1, 1, true)
  texCache.set(key, tex)
  return tex
}

export function getTrophyPlaqueTexture(): THREE.CanvasTexture {
  const key = 'trophy-plaque-hd'
  const cached = texCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 384
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#CFA954'
  ctx.fillRect(0, 0, 1024, 384)

  ctx.strokeStyle = '#171717'
  ctx.lineWidth = 10
  ctx.strokeRect(24, 24, 976, 336)

  ctx.fillStyle = '#171717'
  ctx.font = 'bold 80px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('0TH PLACE', 512, 168)

  ctx.font = 'bold 44px sans-serif'
  ctx.fillText('CONGRATULATIONS ON EXISTING', 512, 275)

  const tex = makeCanvasTex(canvas, 1, 1, true)
  texCache.set(key, tex)
  return tex
}

export function getVinylGrooveTexture(): THREE.CanvasTexture {
  const key = 'vinyl-groove-hd'
  const cached = texCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#0D0D10'
  ctx.fillRect(0, 0, 1024, 1024)

  for (let r = 176; r < 504; r += 4) {
    ctx.strokeStyle = r % 12 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.025)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.arc(512, 512, r, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.fillStyle = '#B6F33A'
  ctx.beginPath()
  ctx.arc(512, 512, 148, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#171717'
  ctx.font = 'bold 36px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('SILENT™', 512, 464)
  ctx.font = '26px monospace'
  ctx.fillText('00:00 SIDE A', 512, 572)

  const tex = makeCanvasTex(canvas, 1, 1, true)
  texCache.set(key, tex)
  return tex
}
