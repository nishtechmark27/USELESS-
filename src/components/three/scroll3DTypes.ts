export interface Scroll3DState {
  rotX: number
  rotY: number
  rotZ: number
  posX: number
  posY: number
  posZ: number
  scale: number
  cameraZ: number
  explode: number
}

export const DEFAULT_SCROLL_3D_STATE: Scroll3DState = {
  rotX: 0.12,
  rotY: -0.45,
  rotZ: 0,
  posX: 0,
  posY: 0,
  posZ: 0,
  scale: 1,
  cameraZ: 5.2,
  explode: 0
}
