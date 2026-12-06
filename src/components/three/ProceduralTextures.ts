import * as THREE from 'three'
export {
  getWetTreadPBR,
  getWetSidewallPBR,
  getKilnBrickPBR,
  getTravertinePBR,
  getBasaltPBR,
  getBraidedCordPBR,
  getWalnutWoodPBR,
  getBookLinenPBR,
  getAnisotropicMetalPBR,
  getCarbonTwillPBR,
  getEngravedScissorsTexture,
  getPitwallScreenTexture,
  getPressureGaugeTexture,
  getTrophyPlaqueTexture,
  getVinylGrooveTexture
} from './PBRTextures'

const textureCache = new Map<string, THREE.CanvasTexture>()

/** Kiln-fired clay with realistic charcoal scorch along top/edges + fine mineral pores */
export function getKilnBrickTextures(): {
  map: THREE.CanvasTexture
  bumpMap: THREE.CanvasTexture
} {
  const cachedMap = textureCache.get('kiln-brick-map')
  const cachedBump = textureCache.get('kiln-brick-bump')
  if (cachedMap && cachedBump) return { map: cachedMap, bumpMap: cachedBump }

  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = 512
  colorCanvas.height = 512
  const ctx = colorCanvas.getContext('2d')!

  const grad = ctx.createLinearGradient(0, 0, 512, 512)
  grad.addColorStop(0, '#1E1B1A')
  grad.addColorStop(0.35, '#42352E')
  grad.addColorStop(0.75, '#7A5B4B')
  grad.addColorStop(1, '#2B2421')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 512)

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = 512
  bumpCanvas.height = 512
  const bctx = bumpCanvas.getContext('2d')!
  bctx.fillStyle = '#808080'
  bctx.fillRect(0, 0, 512, 512)

  for (let i = 0; i < 9000; i++) {
    const x = (i * 79) % 512
    const y = (i * 193 + Math.floor(i / 512) * 17) % 512
    const r = 1 + (i % 3)
    ctx.fillStyle = i % 5 === 0 ? 'rgba(18,16,15,0.38)' : 'rgba(148,112,92,0.18)'
    ctx.fillRect(x, y, r, r)
    bctx.fillStyle = i % 4 === 0 ? '#303030' : '#B5B5B5'
    bctx.fillRect(x, y, r, r)
  }

  const map = new THREE.CanvasTexture(colorCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  textureCache.set('kiln-brick-map', map)
  textureCache.set('kiln-brick-bump', bumpMap)
  return { map, bumpMap }
}

/** Porous warm travertine stone texture */
export function getTravertineTexture(): THREE.CanvasTexture {
  const key = 'travertine'
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#DFD6C2'
  ctx.fillRect(0, 0, 512, 512)

  for (let y = 0; y < 512; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(185,174,152,0.22)' : 'rgba(244,240,228,0.18)'
    ctx.fillRect(0, y, 512, 2)
  }
  for (let i = 0; i < 1200; i++) {
    const x = (i * 97) % 512
    const y = (i * 151) % 512
    ctx.fillStyle = 'rgba(130,118,98,0.28)'
    ctx.fillRect(x, y, 2 + (i % 6), 1 + (i % 2))
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}

/** Volcanic honed basalt stone texture */
export function getBasaltTexture(): THREE.CanvasTexture {
  const key = 'basalt'
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#1B1B1B'
  ctx.fillRect(0, 0, 512, 512)

  for (let i = 0; i < 6500; i++) {
    const x = (i * 113) % 512
    const y = (i * 211) % 512
    ctx.fillStyle = i % 3 === 0 ? 'rgba(8,8,8,0.5)' : 'rgba(65,65,62,0.28)'
    ctx.fillRect(x, y, 1 + (i % 2), 1 + (i % 2))
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}

/** Braided obsidian & brass textile weave texture */
export function getBraidedGoldBlackTexture(): THREE.CanvasTexture {
  const key = 'braided-gold-black'
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#161616'
  ctx.fillRect(0, 0, 256, 256)

  for (let i = -256; i < 512; i += 16) {
    ctx.strokeStyle = '#2B2B29'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + 256, 256)
    ctx.stroke()

    ctx.strokeStyle = i % 48 === 0 ? '#C8A756' : '#0E0E0E'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(i + 256, 0)
    ctx.lineTo(i, 256)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(16, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}

/** Oiled American walnut wood grain */
export function getWalnutWoodTexture(): THREE.CanvasTexture {
  const key = 'walnut-wood'
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#4B301E'
  ctx.fillRect(0, 0, 512, 512)

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.05) * 14
    ctx.fillStyle = y % 6 === 0 ? 'rgba(32,18,10,0.38)' : 'rgba(105,72,48,0.2)'
    ctx.fillRect(0, (y + wave + 512) % 512, 512, 2)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}

/** Raw Belgian linen / cotton weave */
export function getLinenTexture(color = '#DDD6C3'): THREE.CanvasTexture {
  const key = `linen-${color}`
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 256; i += 3) {
    ctx.fillStyle = i % 6 === 0 ? 'rgba(23,23,23,0.045)' : 'rgba(255,255,255,0.08)'
    ctx.fillRect(i, 0, 1, 256)
    ctx.fillRect(0, i, 256, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 3)
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}

export function getBrushedMetalTexture(base = '#888888'): THREE.CanvasTexture {
  const key = `brushed-metal-${base}`
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 256)

  for (let y = 0; y < 256; y++) {
    const alpha = ((y * 37) % 12) / 100
    ctx.fillStyle = y % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`
    ctx.fillRect(0, y, 256, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}

export function getTypographicLabelTexture(
  title: string,
  subtitle: string,
  darkBg = false
): THREE.CanvasTexture {
  const key = `label-${title}-${subtitle}-${darkBg}`
  const cached = textureCache.get(key)
  if (cached) return cached

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = darkBg ? '#171717' : '#F4F1E8'
  ctx.fillRect(0, 0, 512, 256)

  ctx.strokeStyle = darkBg ? '#B6F33A' : '#171717'
  ctx.lineWidth = 4
  ctx.strokeRect(14, 14, 484, 228)

  ctx.fillStyle = darkBg ? '#F4F1E8' : '#171717'
  ctx.font = 'bold 44px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('USELESS™', 256, 94)

  ctx.fillStyle = darkBg ? '#B6F33A' : '#171717'
  ctx.font = '600 22px sans-serif'
  ctx.fillText(title.toUpperCase(), 256, 146)

  ctx.fillStyle = '#8A8984'
  ctx.font = '18px sans-serif'
  ctx.fillText(subtitle.toUpperCase(), 256, 190)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, tex)
  return tex
}
