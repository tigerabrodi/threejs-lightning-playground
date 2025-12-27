import { Suspense } from 'react'
import { Html } from '@react-three/drei'
import type { LightingState } from '../../types/lighting'
import { SceneCanvas } from './SceneCanvas'
import { Ground } from './Ground'
import { SceneLights } from './SceneLights'
import { Model } from './Model'

type SceneProps = {
  lighting: LightingState
  modelUrl: string | null
}

function LoadingFallback() {
  return (
    <Html center>
      <div className="text-white text-lg bg-black/50 px-4 py-2 rounded">
        Loading model...
      </div>
    </Html>
  )
}

export default function Scene({ lighting, modelUrl }: SceneProps) {
  return (
    <SceneCanvas>
      <Ground />
      <SceneLights lighting={lighting} />
      <Suspense fallback={<LoadingFallback />}>
        <Model url={modelUrl} />
      </Suspense>
    </SceneCanvas>
  )
}

export { SceneCanvas } from './SceneCanvas'
export { Ground } from './Ground'
export { SceneLights } from './SceneLights'
export { Model } from './Model'
