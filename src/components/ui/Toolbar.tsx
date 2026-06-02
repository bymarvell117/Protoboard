import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useBoardStore } from '../../store/boardStore'
import type { WireColor } from '../../types'

const WIRE_COLORS: { color: WireColor; hex: string }[] = [
  { color: 'red', hex: '#ff3333' },
  { color: 'black', hex: '#444' },
  { color: 'yellow', hex: '#ffdd00' },
  { color: 'green', hex: '#00cc44' },
  { color: 'blue', hex: '#4488ff' },
  { color: 'white', hex: '#ddd' },
  { color: 'orange', hex: '#ff8800' },
]

export const Toolbar: React.FC = () => {
  const location = useLocation()
  const mode = useBoardStore(s => s.mode)
  const setMode = useBoardStore(s => s.setMode)
  const selectedWireColor = useBoardStore(s => s.selectedWireColor)
  const setWireColor = useBoardStore(s => s.setWireColor)
  const isSimulator = location.pathname === '/'

  return (
    <header className="flex items-center h-10 px-3 border-b border-gray-800 bg-gray-950 gap-3 flex-shrink-0 z-10">
      {/* Logo */}
      <div className="text-sm font-bold text-green-400 mr-2 tracking-tight">
        ⚡ Protoboard
      </div>

      {/* Nav */}
      <div className="flex gap-1">
        <Link to="/" className={`px-3 py-1 rounded text-xs font-medium transition-colors ${location.pathname === '/' ? 'bg-green-900/60 text-green-300' : 'text-gray-500 hover:text-gray-300'}`}>
          Simulador
        </Link>
        <Link to="/tutorials" className={`px-3 py-1 rounded text-xs font-medium transition-colors ${location.pathname.startsWith('/tutorials') ? 'bg-green-900/60 text-green-300' : 'text-gray-500 hover:text-gray-300'}`}>
          Tutoriales
        </Link>
      </div>

      {isSimulator && (
        <>
          <div className="w-px h-5 bg-gray-800 mx-1" />

          {/* Mode buttons */}
          <div className="flex gap-1">
            {[
              { m: 'select' as const, label: 'Seleccionar', key: 'S', icon: '↖' },
              { m: 'wire' as const, label: 'Cable', key: 'W', icon: '〰' },
              { m: 'delete' as const, label: 'Borrar', key: 'D', icon: '✕' },
            ].map(({ m, label, key, icon }) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                title={`${label} (${key})`}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors flex items-center gap-1 ${
                  mode === m ? 'bg-green-900 text-green-300 border border-green-700' : 'text-gray-500 hover:text-gray-300 border border-transparent'
                }`}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>

          {mode === 'wire' && (
            <>
              <div className="w-px h-5 bg-gray-800 mx-1" />
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-gray-600">Color:</span>
                {WIRE_COLORS.map(({ color, hex }) => (
                  <button
                    key={color}
                    onClick={() => setWireColor(color)}
                    title={color}
                    className="w-5 h-5 rounded-full transition-transform hover:scale-110"
                    style={{
                      backgroundColor: hex,
                      border: selectedWireColor === color ? '2px solid white' : '1px solid rgba(255,255,255,0.2)',
                    }}
                  />
                ))}
              </div>
            </>
          )}

          <div className="ml-auto text-xs text-gray-700 hidden md:block">
            Del/Backspace: borrar · R: rotar · Esc: cancelar
          </div>
        </>
      )}
    </header>
  )
}
