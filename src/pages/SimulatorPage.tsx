import React from 'react'
import { Protoboard } from '../components/board/Protoboard'
import { ComponentLibrary } from '../components/components-panel/ComponentLibrary'
import { SimulatorPanel } from '../components/simulator/SimulatorPanel'
import { AlertBar } from '../components/alerts/AlertBar'
import { useSimulation } from '../hooks/useSimulation'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'

export const SimulatorPage: React.FC = () => {
  useSimulation()
  useKeyboardShortcuts()

  return (
    <div className="flex flex-col h-full">
      <AlertBar />
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: component library */}
        <div className="w-56 flex-shrink-0 overflow-hidden">
          <ComponentLibrary />
        </div>

        {/* Center: board */}
        <Protoboard />

        {/* Right panel: simulator */}
        <div className="w-64 flex-shrink-0 overflow-hidden">
          <SimulatorPanel />
        </div>
      </div>
    </div>
  )
}
