import React from 'react'

type Vec3SliderProps = {
  label: string
  value: [number, number, number]
  onChange: (value: [number, number, number]) => void
  min: number
  max: number
  step: number
}

const axisConfig = [
  { axis: 'X', index: 0, color: 'text-red-400', accent: 'accent-red-500' },
  { axis: 'Y', index: 1, color: 'text-green-400', accent: 'accent-green-500' },
  { axis: 'Z', index: 2, color: 'text-blue-400', accent: 'accent-blue-500' },
] as const

export const Vec3Slider: React.FC<Vec3SliderProps> = ({ label, value, onChange, min, max, step }) => {
  const handleAxisChange = (index: number, newValue: number) => {
    const newVec: [number, number, number] = [...value]
    newVec[index] = newValue
    onChange(newVec)
  }

  return (
    <div className="py-1">
      <span className="text-sm text-gray-300 block mb-2">{label}</span>
      <div className="space-y-1 pl-2">
        {axisConfig.map(({ axis, index, color, accent }) => (
          <div key={axis} className="flex items-center gap-2">
            <span className={`text-xs font-bold w-4 ${color}`}>{axis}</span>
            <input
              type="range"
              value={value[index]}
              onChange={(e) => handleAxisChange(index, parseFloat(e.target.value))}
              min={min}
              max={max}
              step={step}
              className={`flex-1 h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer ${accent}`}
            />
            <span className="text-xs text-gray-400 font-mono w-10 text-right">
              {value[index].toFixed(step < 1 ? 1 : 0)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Vec3Slider
