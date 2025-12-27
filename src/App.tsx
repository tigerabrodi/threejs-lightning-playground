import { useState } from 'react'
import Scene from './components/Scene'
import { ControlPanel } from './components/UI'
import { type LightingState, DEFAULT_LIGHTING_STATE } from './types/lighting'

function App() {
  const [lighting, setLighting] = useState<LightingState>(DEFAULT_LIGHTING_STATE)
  const [modelUrl, setModelUrl] = useState<string | null>(null)

  return (
    <div className="w-screen h-screen bg-black">
      <Scene lighting={lighting} modelUrl={modelUrl} />
      <ControlPanel
        lighting={lighting}
        onLightingChange={setLighting}
        onFileSelect={setModelUrl}
      />
    </div>
  )
}

export default App
