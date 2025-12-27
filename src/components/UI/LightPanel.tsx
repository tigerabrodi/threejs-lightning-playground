import React from 'react'
import Toggle from './Toggle'

type LightPanelProps = {
  title: string
  enabled: boolean
  onToggle: (enabled: boolean) => void
  children: React.ReactNode
}

export const LightPanel: React.FC<LightPanelProps> = ({ title, enabled, onToggle, children }) => {
  return (
    <div className="border border-gray-700 rounded-lg overflow-hidden">
      <div className="bg-gray-800/50 px-3 py-2">
        <Toggle label={title} value={enabled} onChange={onToggle} />
      </div>
      <div
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${enabled ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="px-3 py-2 space-y-1 border-t border-gray-700/50">
          {children}
        </div>
      </div>
    </div>
  )
}

export default LightPanel
