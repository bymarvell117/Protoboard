import React, { useState } from 'react'
import { COMPONENT_SPECS } from '../../engine/componentSpecs'
import type { ComponentType } from '../../types'
import { ComponentCard } from './ComponentCard'
import { useBoardStore } from '../../store/boardStore'
import { useCircuitStore } from '../../store/circuitStore'

const CATEGORIES: { label: string; types: ComponentType[] }[] = [
  { label: 'Pasivos', types: ['resistor', 'capacitor'] },
  { label: 'Semiconductores', types: ['led', 'diode', 'transistor-npn', 'transistor-pnp'] },
  { label: 'Fuentes / Conexión', types: ['voltage-source', 'wire-bridge'] },
]

export const ComponentLibrary: React.FC = () => {
  const [selected, setSelected] = useState<ComponentType | null>(null)
  const selectedSpec = selected ? COMPONENT_SPECS[selected] : null
  const removeComponent = useBoardStore(s => s.removeComponent)
  const selectedCompId = useBoardStore(s => s.selectedComponentId)
  const selectedComp = useBoardStore(s => s.components[selectedCompId ?? ''])
  const updateValue = useBoardStore(s => s.updateComponentValue)
  const updateLabel = useBoardStore(s => s.updateComponentLabel)
  const rotateComponent = useBoardStore(s => s.rotateComponent)
  const alerts = useCircuitStore(s => s.alerts)

  return (
    <div className="flex flex-col h-full bg-gray-950 border-r border-gray-800">
      <div className="p-3 border-b border-gray-800">
        <h2 className="text-sm font-bold text-green-400 uppercase tracking-widest">Componentes</h2>
        <p className="text-xs text-gray-600 mt-1">Arrastra al protoboard</p>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-4">
        {CATEGORIES.map(cat => (
          <div key={cat.label}>
            <div className="text-xs text-gray-600 uppercase tracking-wider px-1 mb-1">{cat.label}</div>
            <div className="space-y-1">
              {cat.types.map(type => (
                <ComponentCard
                  key={type}
                  spec={COMPONENT_SPECS[type]}
                  isSelected={selected === type}
                  onClick={() => setSelected(s => s === type ? null : type)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected component from library — specs */}
      {selectedSpec && !selectedComp && (
        <div className="border-t border-gray-800 p-3 bg-gray-900/50">
          <div className="text-xs font-bold text-green-400 mb-2">{selectedSpec.label}</div>
          <div className="text-xs text-gray-400 space-y-1">
            <div>Pines: <span className="text-gray-200">{selectedSpec.pinCount}</span></div>
            <div>Vmax: <span className="text-gray-200">{selectedSpec.maxRatings.maxVolts}V</span></div>
            <div>Imax: <span className="text-gray-200">{selectedSpec.maxRatings.maxAmps * 1000}mA</span></div>
            <div>Pmax: <span className="text-gray-200">{selectedSpec.maxRatings.maxWatts * 1000}mW</span></div>
          </div>
        </div>
      )}

      {/* Placed component editor */}
      {selectedComp && (
        <div className="border-t border-gray-800 p-3 bg-gray-900/50">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold text-green-400">Editar componente</div>
            <button
              onClick={() => removeComponent(selectedComp.id)}
              className="text-xs text-red-500 hover:text-red-400 px-2 py-0.5 rounded border border-red-800 hover:border-red-600"
            >
              ✕ Eliminar
            </button>
          </div>

          <div className="space-y-2">
            <label className="block">
              <span className="text-xs text-gray-500">Etiqueta</span>
              <input
                type="text"
                value={selectedComp.label}
                onChange={e => updateLabel(selectedComp.id, e.target.value)}
                className="w-full mt-1 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-gray-200 font-mono focus:outline-none focus:border-green-600"
              />
            </label>

            {selectedComp.type === 'resistor' && (
              <label className="block">
                <span className="text-xs text-gray-500">Resistencia (Ω)</span>
                <input
                  type="number"
                  value={selectedComp.value}
                  min={1}
                  onChange={e => updateValue(selectedComp.id, Number(e.target.value))}
                  className="w-full mt-1 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-gray-200 font-mono focus:outline-none focus:border-green-600"
                />
              </label>
            )}

            {selectedComp.type === 'voltage-source' && (
              <label className="block">
                <span className="text-xs text-gray-500">Voltaje (V)</span>
                <input
                  type="number"
                  value={selectedComp.value}
                  step={0.1}
                  onChange={e => updateValue(selectedComp.id, Number(e.target.value))}
                  className="w-full mt-1 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-gray-200 font-mono focus:outline-none focus:border-green-600"
                />
              </label>
            )}

            <button
              onClick={() => rotateComponent(selectedComp.id)}
              className="w-full text-xs py-1 rounded border border-gray-700 text-gray-400 hover:border-blue-600 hover:text-blue-400 transition-colors"
            >
              ↻ Rotar (R)
            </button>
          </div>

          {/* Component alerts */}
          {alerts.filter(a => a.componentId === selectedComp.id).map(alert => (
            <div key={alert.id} className={`mt-2 text-xs p-2 rounded border-l-2 ${
              alert.severity === 'danger' ? 'bg-red-950/50 border-red-500 text-red-300' :
              alert.severity === 'warning' ? 'bg-yellow-950/50 border-yellow-500 text-yellow-300' :
              'bg-blue-950/50 border-blue-500 text-blue-300'
            }`}>
              <div className="font-bold">{alert.message}</div>
              <div className="text-xs opacity-80 mt-0.5">{alert.detail}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
