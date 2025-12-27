// Light configuration types - THE CONTRACT between Scene and UI

export type AmbientLightConfig = {
  enabled: boolean
  color: string
  intensity: number
}

export type HemisphereLightConfig = {
  enabled: boolean
  skyColor: string
  groundColor: string
  intensity: number
}

export type DirectionalLightConfig = {
  enabled: boolean
  color: string
  intensity: number
  position: [number, number, number]
  castShadow: boolean
}

export type PointLightConfig = {
  enabled: boolean
  color: string
  intensity: number
  position: [number, number, number]
  decay: number
}

export type SpotLightConfig = {
  enabled: boolean
  color: string
  intensity: number
  position: [number, number, number]
  angle: number
  penumbra: number
  decay: number
  distance: number
  castShadow: boolean
}

export type RectAreaLightConfig = {
  enabled: boolean
  color: string
  intensity: number
  width: number
  height: number
  position: [number, number, number]
  rotation: [number, number, number]
}

export type LightingState = {
  ambient: AmbientLightConfig
  hemisphere: HemisphereLightConfig
  directional: DirectionalLightConfig
  point: PointLightConfig
  spot: SpotLightConfig
  rectArea: RectAreaLightConfig
}

// Default values
export const DEFAULT_LIGHTING_STATE: LightingState = {
  ambient: {
    enabled: true,
    color: '#ffffff',
    intensity: 0.3,
  },
  hemisphere: {
    enabled: false,
    skyColor: '#87CEEB',
    groundColor: '#362907',
    intensity: 0.5,
  },
  directional: {
    enabled: true,
    color: '#ffffff',
    intensity: 1.5,
    position: [5, 10, 5],
    castShadow: true,
  },
  point: {
    enabled: false,
    color: '#ffffff',
    intensity: 50,
    position: [0, 3, 0],
    decay: 2,
  },
  spot: {
    enabled: false,
    color: '#ffffff',
    intensity: 50,
    position: [0, 8, 0],
    angle: Math.PI / 6,
    penumbra: 0.3,
    decay: 2,
    distance: 0,
    castShadow: true,
  },
  rectArea: {
    enabled: false,
    color: '#ffffff',
    intensity: 5,
    width: 4,
    height: 4,
    position: [0, 5, -3],
    rotation: [-Math.PI / 2, 0, 0],
  },
}
