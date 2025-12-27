import React from 'react'

type SliderProps = {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step: number
}

export const Slider: React.FC<SliderProps> = ({ label, value, onChange, min, max, step }) => {
  return (
    <div className="py-1">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-300">{label}</span>
        <span className="text-xs text-gray-400 font-mono">{value.toFixed(step < 1 ? 2 : 0)}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 w-8 text-right">{min}</span>
        <input
          type="range"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <span className="text-xs text-gray-500 w-8">{max}</span>
      </div>
    </div>
  )
}

export default Slider
