import React from 'react'
import { type LightingState, DEFAULT_LIGHTING_STATE } from '../../types/lighting'
import FileUploader from './FileUploader'
import LightPanel from './LightPanel'
import ColorInput from './ColorInput'
import Slider from './Slider'
import Vec3Slider from './Vec3Slider'
import Toggle from './Toggle'

type ControlPanelProps = {
  lighting: LightingState
  onLightingChange: (lighting: LightingState) => void
  onFileSelect: (url: string) => void
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  lighting,
  onLightingChange,
  onFileSelect,
}) => {
  // Helper to update a specific light type
  const updateLight = <K extends keyof LightingState>(
    lightType: K,
    updates: Partial<LightingState[K]>
  ) => {
    onLightingChange({
      ...lighting,
      [lightType]: {
        ...lighting[lightType],
        ...updates,
      },
    })
  }

  // Convert radians to degrees for display
  const radToDeg = (rad: number) => (rad * 180) / Math.PI
  // Convert degrees to radians for storage
  const degToRad = (deg: number) => (deg * Math.PI) / 180

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-[#111111ee] backdrop-blur-sm overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Lighting Controls</h2>
          <button
            onClick={() => onLightingChange(DEFAULT_LIGHTING_STATE)}
            className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
          >
            Reset
          </button>
        </div>

        {/* File Uploader */}
        <FileUploader onFileSelect={onFileSelect} />

        {/* Ambient Light */}
        <LightPanel
          title="Ambient Light"
          enabled={lighting.ambient.enabled}
          onToggle={(enabled) => updateLight('ambient', { enabled })}
        >
          <ColorInput
            label="Color"
            value={lighting.ambient.color}
            onChange={(color) => updateLight('ambient', { color })}
          />
          <Slider
            label="Intensity"
            value={lighting.ambient.intensity}
            onChange={(intensity) => updateLight('ambient', { intensity })}
            min={0}
            max={3}
            step={0.01}
          />
        </LightPanel>

        {/* Hemisphere Light */}
        <LightPanel
          title="Hemisphere Light"
          enabled={lighting.hemisphere.enabled}
          onToggle={(enabled) => updateLight('hemisphere', { enabled })}
        >
          <ColorInput
            label="Sky Color"
            value={lighting.hemisphere.skyColor}
            onChange={(skyColor) => updateLight('hemisphere', { skyColor })}
          />
          <ColorInput
            label="Ground Color"
            value={lighting.hemisphere.groundColor}
            onChange={(groundColor) => updateLight('hemisphere', { groundColor })}
          />
          <Slider
            label="Intensity"
            value={lighting.hemisphere.intensity}
            onChange={(intensity) => updateLight('hemisphere', { intensity })}
            min={0}
            max={3}
            step={0.01}
          />
        </LightPanel>

        {/* Directional Light */}
        <LightPanel
          title="Directional Light"
          enabled={lighting.directional.enabled}
          onToggle={(enabled) => updateLight('directional', { enabled })}
        >
          <ColorInput
            label="Color"
            value={lighting.directional.color}
            onChange={(color) => updateLight('directional', { color })}
          />
          <Slider
            label="Intensity"
            value={lighting.directional.intensity}
            onChange={(intensity) => updateLight('directional', { intensity })}
            min={0}
            max={5}
            step={0.01}
          />
          <Vec3Slider
            label="Position"
            value={lighting.directional.position}
            onChange={(position) => updateLight('directional', { position })}
            min={-20}
            max={20}
            step={0.1}
          />
          <Toggle
            label="Cast Shadow"
            value={lighting.directional.castShadow}
            onChange={(castShadow) => updateLight('directional', { castShadow })}
          />
        </LightPanel>

        {/* Point Light */}
        <LightPanel
          title="Point Light"
          enabled={lighting.point.enabled}
          onToggle={(enabled) => updateLight('point', { enabled })}
        >
          <ColorInput
            label="Color"
            value={lighting.point.color}
            onChange={(color) => updateLight('point', { color })}
          />
          <Slider
            label="Intensity"
            value={lighting.point.intensity}
            onChange={(intensity) => updateLight('point', { intensity })}
            min={0}
            max={100}
            step={1}
          />
          <Vec3Slider
            label="Position"
            value={lighting.point.position}
            onChange={(position) => updateLight('point', { position })}
            min={-20}
            max={20}
            step={0.1}
          />
          <Slider
            label="Decay"
            value={lighting.point.decay}
            onChange={(decay) => updateLight('point', { decay })}
            min={0}
            max={3}
            step={0.01}
          />
        </LightPanel>

        {/* Spot Light */}
        <LightPanel
          title="Spot Light"
          enabled={lighting.spot.enabled}
          onToggle={(enabled) => updateLight('spot', { enabled })}
        >
          <ColorInput
            label="Color"
            value={lighting.spot.color}
            onChange={(color) => updateLight('spot', { color })}
          />
          <Slider
            label="Intensity"
            value={lighting.spot.intensity}
            onChange={(intensity) => updateLight('spot', { intensity })}
            min={0}
            max={100}
            step={1}
          />
          <Vec3Slider
            label="Position"
            value={lighting.spot.position}
            onChange={(position) => updateLight('spot', { position })}
            min={-20}
            max={20}
            step={0.1}
          />
          <Slider
            label="Angle"
            value={lighting.spot.angle}
            onChange={(angle) => updateLight('spot', { angle })}
            min={0}
            max={1.57}
            step={0.01}
          />
          <Slider
            label="Penumbra"
            value={lighting.spot.penumbra}
            onChange={(penumbra) => updateLight('spot', { penumbra })}
            min={0}
            max={1}
            step={0.01}
          />
          <Slider
            label="Decay"
            value={lighting.spot.decay}
            onChange={(decay) => updateLight('spot', { decay })}
            min={0}
            max={3}
            step={0.01}
          />
          <Slider
            label="Distance"
            value={lighting.spot.distance}
            onChange={(distance) => updateLight('spot', { distance })}
            min={0}
            max={50}
            step={0.1}
          />
          <Toggle
            label="Cast Shadow"
            value={lighting.spot.castShadow}
            onChange={(castShadow) => updateLight('spot', { castShadow })}
          />
        </LightPanel>

        {/* Rect Area Light */}
        <LightPanel
          title="Rect Area Light"
          enabled={lighting.rectArea.enabled}
          onToggle={(enabled) => updateLight('rectArea', { enabled })}
        >
          <ColorInput
            label="Color"
            value={lighting.rectArea.color}
            onChange={(color) => updateLight('rectArea', { color })}
          />
          <Slider
            label="Intensity"
            value={lighting.rectArea.intensity}
            onChange={(intensity) => updateLight('rectArea', { intensity })}
            min={0}
            max={10}
            step={0.1}
          />
          <Slider
            label="Width"
            value={lighting.rectArea.width}
            onChange={(width) => updateLight('rectArea', { width })}
            min={0.1}
            max={20}
            step={0.1}
          />
          <Slider
            label="Height"
            value={lighting.rectArea.height}
            onChange={(height) => updateLight('rectArea', { height })}
            min={0.1}
            max={20}
            step={0.1}
          />
          <Vec3Slider
            label="Position"
            value={lighting.rectArea.position}
            onChange={(position) => updateLight('rectArea', { position })}
            min={-20}
            max={20}
            step={0.1}
          />
          <Vec3Slider
            label="Rotation (deg)"
            value={[
              radToDeg(lighting.rectArea.rotation[0]),
              radToDeg(lighting.rectArea.rotation[1]),
              radToDeg(lighting.rectArea.rotation[2]),
            ]}
            onChange={(rotation) =>
              updateLight('rectArea', {
                rotation: [degToRad(rotation[0]), degToRad(rotation[1]), degToRad(rotation[2])],
              })
            }
            min={-180}
            max={180}
            step={1}
          />
        </LightPanel>
      </div>
    </div>
  )
}

export default ControlPanel
