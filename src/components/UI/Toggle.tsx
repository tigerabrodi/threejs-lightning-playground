import React from 'react'

type ToggleProps = {
  label: string
  value: boolean
  onChange: (value: boolean) => void
}

export const Toggle: React.FC<ToggleProps> = ({ label, value, onChange }) => {
  return (
    <label className="flex items-center justify-between cursor-pointer py-1">
      <span className="text-sm text-gray-300">{label}</span>
      <div className="relative">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200"></div>
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 peer-checked:translate-x-5"></div>
      </div>
    </label>
  )
}

export default Toggle
