import { useEffect, useRef } from 'react'
import { RectAreaLight } from 'three'
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js'
import type { LightingState } from '../../types/lighting'

type SceneLightsProps = {
  lighting: LightingState
}

// Initialize RectAreaLight uniforms once
let rectAreaLightInitialized = false

export function SceneLights({ lighting }: SceneLightsProps) {
  const rectAreaLightRef = useRef<RectAreaLight>(null)

  useEffect(() => {
    if (!rectAreaLightInitialized) {
      RectAreaLightUniformsLib.init()
      rectAreaLightInitialized = true
    }
  }, [])

  return (
    <>
      {/* Ambient Light */}
      {lighting.ambient.enabled && (
        <ambientLight
          color={lighting.ambient.color}
          intensity={lighting.ambient.intensity}
        />
      )}

      {/* Hemisphere Light */}
      {lighting.hemisphere.enabled && (
        <hemisphereLight
          color={lighting.hemisphere.skyColor}
          groundColor={lighting.hemisphere.groundColor}
          intensity={lighting.hemisphere.intensity}
        />
      )}

      {/* Directional Light */}
      {lighting.directional.enabled && (
        <directionalLight
          color={lighting.directional.color}
          intensity={lighting.directional.intensity}
          position={lighting.directional.position}
          castShadow={lighting.directional.castShadow}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-camera-near={0.1}
          shadow-camera-far={50}
        />
      )}

      {/* Point Light */}
      {lighting.point.enabled && (
        <pointLight
          color={lighting.point.color}
          intensity={lighting.point.intensity}
          position={lighting.point.position}
          decay={lighting.point.decay}
        />
      )}

      {/* Spot Light */}
      {lighting.spot.enabled && (
        <spotLight
          color={lighting.spot.color}
          intensity={lighting.spot.intensity}
          position={lighting.spot.position}
          angle={lighting.spot.angle}
          penumbra={lighting.spot.penumbra}
          decay={lighting.spot.decay}
          distance={lighting.spot.distance}
          castShadow={lighting.spot.castShadow}
          shadow-mapSize={[2048, 2048]}
        />
      )}

      {/* RectArea Light */}
      {lighting.rectArea.enabled && (
        <rectAreaLight
          ref={rectAreaLightRef}
          color={lighting.rectArea.color}
          intensity={lighting.rectArea.intensity}
          width={lighting.rectArea.width}
          height={lighting.rectArea.height}
          position={lighting.rectArea.position}
          rotation={lighting.rectArea.rotation}
        />
      )}
    </>
  )
}
