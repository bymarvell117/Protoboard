import React, { useState } from 'react'
import { useCircuitStore } from '../../store/circuitStore'
import { useBoardStore } from '../../store/boardStore'

const formatV = (v: number) => `${v.toFixed(3)} V`
const formatA = (a: number) => a >= 0.001 ? `${(a * 1000).toFixed(2)} mA` : `${(a * 1e6).toFixed(1)} µA`
const formatW = (w: number) => w >= 0.001 ? `${(w * 1000).toFixed(2)} mW` : `${(w * 1e6).toFixed(1)} µW`

export const SimulatorPanel: React.FC = () => {
  const voltage = useCircuitStore(s => s.voltage)
  const maxCurrent = useCircuitStore(s => s.maxCurrent)
  const setVoltage = useCircuitStore(s => s.setVoltage)
  const setMaxCurrent = useCircuitStore(s => s.setMaxCurrent)
  const result = useCircuitStore(s => s.lastResult)
  const alerts = useCircuitStore(s => s.alerts)
  const isSimulating = useCircuitStore(s => s.isSimulating)
  const clearBoard = useBoardStore(s => s.clearBoard)
  const [activeTab, setActiveTab] = useState<'circuit' | 'ohm'>('circuit')

  return (
    <div className="flex flex-col h-full bg-gray-950 border-l border-gray-800 text-sm">
      {/* Header */}
      <div className="p-3 border-b border-gray-800">
        <h2 className="text-sm font-bold text-green-400 uppercase tracking-widest">Simulador</h2>
        <div className="flex gap-1 mt-2">
          <button
            onClick={() => setActiveTab('circuit')}
            className={`flex-1 py-1 rounded text-xs font-medium transition-colors ${activeTab === 'circuit' ? 'bg-green-900 text-green-300' : 'text-gray-500 hover:text-gray-300'}`}
          >Circuito</button>
          <button
            onClick={() => setActiveTab('ohm')}
            className={`flex-1 py-1 rounded text-xs font-medium transition-colors ${activeTab === 'ohm' ? 'bg-green-900 text-green-300' : 'text-gray-500 hover:text-gray-300'}`}
          >Ley de Ohm</button>
        </div>
      </div>

      {activeTab === 'circuit' && (
        <div className="flex-1 overflow-y-auto">
          {/* Voltage source config */}
          <div className="p-3 border-b border-gray-800">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Fuente de alimentación</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <span className="text-xs text-gray-400 w-20">Voltaje (V)</span>
                <input
                  type="range" min={1} max={30} step={0.1} value={voltage}
                  onChange={e => setVoltage(Number(e.target.value))}
                  className="flex-1 accent-green-500"
                />
                <span className="text-xs font-mono text-green-400 w-12 text-right">{voltage.toFixed(1)}V</span>
              </label>
              <label className="flex items-center gap-2">
                <span className="text-xs text-gray-400 w-20">Imax (A)</span>
                <input
                  type="range" min={0.1} max={5} step={0.1} value={maxCurrent}
                  onChange={e => setMaxCurrent(Number(e.target.value))}
                  className="flex-1 accent-green-500"
                />
                <span className="text-xs font-mono text-green-400 w-12 text-right">{maxCurrent.toFixed(1)}A</span>
              </label>
            </div>
          </div>

          {/* Alerts */}
          {alerts.length > 0 && (
            <div className="p-3 border-b border-gray-800 space-y-2">
              <div className="text-xs text-gray-500 uppercase tracking-wider">Alertas</div>
              {alerts.map(alert => (
                <div key={alert.id} className={`p-2 rounded text-xs border-l-2 ${
                  alert.severity === 'danger' ? 'bg-red-950/60 border-red-500 text-red-300' :
                  alert.severity === 'warning' ? 'bg-yellow-950/60 border-yellow-500 text-yellow-300' :
                  'bg-blue-950/60 border-blue-500 text-blue-300'
                }`}>
                  <div className="font-bold">{alert.message}</div>
                  <div className="opacity-80 mt-0.5">{alert.detail}</div>
                </div>
              ))}
            </div>
          )}

          {/* Simulation results */}
          <div className="p-3">
            {isSimulating && (
              <div className="text-xs text-gray-500 animate-pulse">Simulando...</div>
            )}
            {!isSimulating && result && !result.solved && (
              <div className="text-xs text-yellow-500 p-2 bg-yellow-950/30 rounded border border-yellow-900">
                {result.errorMessage}
              </div>
            )}
            {!isSimulating && result?.solved && (
              <>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Ramas</div>
                <div className="space-y-1">
                  {result.graph.branches.map(branch => (
                    <div key={branch.id} className={`p-2 rounded text-xs border ${
                      branch.status === 'over-spec' ? 'border-red-800 bg-red-950/30' :
                      branch.status === 'warning' ? 'border-yellow-800 bg-yellow-950/30' :
                      'border-gray-800 bg-gray-900/30'
                    }`}>
                      <div className="flex justify-between">
                        <span className="font-mono text-gray-300">{branch.componentLabel}</span>
                        <span className={`font-bold ${
                          branch.status === 'over-spec' ? 'text-red-400' :
                          branch.status === 'warning' ? 'text-yellow-400' :
                          'text-green-400'
                        }`}>
                          {branch.status === 'over-spec' ? '⚠ FALLA' :
                           branch.status === 'warning' ? '⚠ AVISO' : '✓ OK'}
                        </span>
                      </div>
                      <div className="flex gap-3 mt-1 text-gray-400">
                        <span>V: <span className="text-blue-400">{formatV(branch.voltageDrop)}</span></span>
                        <span>I: <span className="text-yellow-400">{formatA(branch.current)}</span></span>
                        <span>P: <span className="text-orange-400">{formatW(branch.power)}</span></span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Node voltages */}
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-4 mb-2">Nodos</div>
                <div className="grid grid-cols-2 gap-1">
                  {Array.from(result.graph.nodes.values())
                    .filter(n => n.isPower || n.isGround || n.holeIds.size > 0)
                    .slice(0, 8)
                    .map(node => (
                    <div key={node.id} className="flex justify-between text-xs px-2 py-1 bg-gray-900/50 rounded">
                      <span className="font-mono text-gray-400">{node.id}</span>
                      <span className="font-mono text-blue-400">{node.voltage.toFixed(2)}V</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {!isSimulating && !result && (
              <div className="text-xs text-gray-600 text-center py-6">
                Agrega componentes al protoboard para simular el circuito
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'ohm' && <OhmsLawCalculator />}

      {/* Clear button */}
      <div className="p-3 border-t border-gray-800">
        <button
          onClick={clearBoard}
          className="w-full text-xs py-2 rounded border border-red-900 text-red-500 hover:bg-red-950/30 hover:border-red-700 transition-colors"
        >
          Limpiar tablero
        </button>
      </div>
    </div>
  )
}

const OhmsLawCalculator: React.FC = () => {
  const [v, setV] = useState('')
  const [i, setI] = useState('')
  const [r, setR] = useState('')

  const calc = (field: 'v' | 'i' | 'r') => {
    const vn = parseFloat(v)
    const an = parseFloat(i)
    const rn = parseFloat(r)

    if (field === 'v' && !isNaN(an) && !isNaN(rn)) setV((an * rn).toFixed(4))
    if (field === 'i' && !isNaN(vn) && !isNaN(rn)) setI((vn / rn).toFixed(6))
    if (field === 'r' && !isNaN(vn) && !isNaN(an)) setR((vn / an).toFixed(2))
  }

  return (
    <div className="flex-1 p-3 overflow-y-auto">
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Calculadora V = I × R</div>

      <div className="space-y-3">
        {[
          { key: 'v' as const, label: 'Voltaje', unit: 'V', value: v, set: setV },
          { key: 'i' as const, label: 'Corriente', unit: 'A', value: i, set: setI },
          { key: 'r' as const, label: 'Resistencia', unit: 'Ω', value: r, set: setR },
        ].map(field => (
          <div key={field.key} className="flex items-center gap-2">
            <label className="text-xs text-gray-400 w-24">{field.label}</label>
            <input
              type="number"
              value={field.value}
              onChange={e => field.set(e.target.value)}
              placeholder="?"
              className="flex-1 bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-200 font-mono focus:outline-none focus:border-green-600"
            />
            <span className="text-xs text-gray-500 w-4">{field.unit}</span>
            <button
              onClick={() => calc(field.key)}
              className="text-xs px-2 py-1 rounded bg-green-900/50 text-green-400 hover:bg-green-800/50 border border-green-800"
            >
              =
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-gray-900/50 rounded border border-gray-800 text-xs text-gray-400 space-y-1">
        <div className="font-bold text-gray-300 mb-2">Ley de Ohm</div>
        <div>🔵 <span className="font-mono text-blue-400">V = I × R</span> — Voltaje</div>
        <div>🟡 <span className="font-mono text-yellow-400">I = V / R</span> — Corriente</div>
        <div>⬜ <span className="font-mono text-gray-300">R = V / I</span> — Resistencia</div>
        <div>🟠 <span className="font-mono text-orange-400">P = V × I</span> — Potencia</div>
      </div>

      {/* Resistor value calculator */}
      <div className="mt-4">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Resistencia para LED</div>
        <ResistorForLED />
      </div>
    </div>
  )
}

const ResistorForLED: React.FC = () => {
  const [supplyV, setSupplyV] = useState('5')
  const [ledVf, setLedVf] = useState('2.0')
  const [ledMa, setLedMa] = useState('20')

  const vn = parseFloat(supplyV)
  const vf = parseFloat(ledVf)
  const ma = parseFloat(ledMa)
  const r = (!isNaN(vn) && !isNaN(vf) && !isNaN(ma) && ma > 0)
    ? (vn - vf) / (ma / 1000)
    : null

  return (
    <div className="bg-gray-900/50 rounded border border-gray-800 p-2 space-y-2 text-xs">
      {[
        { label: 'Fuente (V)', value: supplyV, set: setSupplyV },
        { label: 'Vf LED (V)', value: ledVf, set: setLedVf },
        { label: 'I LED (mA)', value: ledMa, set: setLedMa },
      ].map(f => (
        <div key={f.label} className="flex items-center gap-2">
          <span className="text-gray-500 w-20">{f.label}</span>
          <input
            type="number"
            value={f.value}
            step={0.1}
            onChange={e => f.set(e.target.value)}
            className="flex-1 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-200 font-mono focus:outline-none focus:border-green-600"
          />
        </div>
      ))}
      {r !== null && r > 0 && (
        <div className="mt-2 p-2 bg-green-950/40 rounded border border-green-900 text-green-400 font-mono">
          R = {r.toFixed(0)} Ω
          {r < 1000 ? '' : ` (${(r / 1000).toFixed(2)} kΩ)`}
        </div>
      )}
      {r !== null && r <= 0 && (
        <div className="mt-2 p-2 bg-red-950/40 rounded border border-red-900 text-red-400 text-xs">
          ⚠ Voltaje de fuente insuficiente para el LED
        </div>
      )}
    </div>
  )
}
