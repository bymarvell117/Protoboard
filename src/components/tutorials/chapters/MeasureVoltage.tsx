import React from 'react'
import { StepBlock } from '../StepBlock'
import { WarningBlock } from '../WarningBlock'

export const MeasureVoltage: React.FC = () => (
  <article className="max-w-2xl mx-auto p-8">
    <h1 className="text-2xl font-bold text-blue-400 mb-2">Cómo medir voltaje</h1>
    <p className="text-gray-500 text-sm mb-8">Con multímetro digital — medición en paralelo</p>

    <WarningBlock severity="caution" title="Medición en PARALELO">
      El voltaje SIEMPRE se mide en paralelo con el componente o nodo. Nunca en serie — hacerlo puede causar un cortocircuito o dañar el multímetro.
    </WarningBlock>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Pasos para medir voltaje DC</h2>
      <StepBlock number={1} title="Conecta las puntas de prueba">
        Inserta la punta <strong className="text-black bg-gray-300 px-1 rounded">negra</strong> (COM) en el jack COM del multímetro, y la punta <strong className="text-red-400">roja</strong> en el jack etiquetado <code className="bg-gray-800 px-1 rounded">V / Ω / mA</code>.
      </StepBlock>
      <StepBlock number={2} title='Selecciona "DC Voltage" (VDC o V─)'>
        Gira el selector al modo <strong className="text-green-400">VDC</strong> o busca el símbolo <code className="bg-gray-800 px-1 rounded font-mono">V─</code>. Si tu multímetro no es autorange, elige el rango mayor al voltaje esperado.
      </StepBlock>
      <StepBlock number={3} title="Conecta las puntas en paralelo">
        Coloca la punta <strong className="text-red-400">roja</strong> en el nodo positivo (más alto voltaje) y la punta <strong className="text-gray-400">negra</strong> en el nodo de referencia o tierra (GND).
      </StepBlock>
      <StepBlock number={4} title="Lee la medición">
        El display mostrará el voltaje en Volts. Un valor negativo indica que invertiste las puntas — es seguro, solo voltea las puntas para leer el valor positivo.
      </StepBlock>
    </section>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Cómo medir voltaje AC</h2>
      <StepBlock number={1} title="Selecciona modo AC (VAC o V~)">
        Gira al modo <code className="bg-gray-800 px-1 rounded font-mono">V~</code> o <strong className="text-green-400">VAC</strong>. Los multímetros digitales muestran el valor RMS (raíz cuadrática media).
      </StepBlock>
      <WarningBlock severity="danger" title="Peligro con voltajes AC del hogar">
        Los tomacorrientes domésticos (110V o 220V AC) son potencialmente letales. Solo mide voltaje AC si estás capacitado para hacerlo y usas equipo de protección adecuado. En proyectos con Arduino/microcontroladores trabaja siempre con DC de baja tensión.
      </WarningBlock>
    </section>

    <section>
      <h2 className="text-lg font-bold text-gray-200 mb-3">Diagrama de conexión</h2>
      <MultimeterVoltageDiagram />
    </section>
  </article>
)

const MultimeterVoltageDiagram: React.FC = () => (
  <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
    <svg viewBox="0 0 320 180" width="100%" className="max-w-sm mx-auto block">
      {/* Battery */}
      <rect x={20} y={70} width={50} height={40} rx={4} fill="#2a2a1a" stroke="#cc8800" strokeWidth={2} />
      <text x={45} y={95} textAnchor="middle" fill="#cc8800" fontSize={12} fontWeight="bold">9V</text>
      <line x1={45} y1={70} x2={45} y2={50} stroke="#cc8800" strokeWidth={2} />
      <line x1={45} y1={110} x2={45} y2={130} stroke="#cc8800" strokeWidth={2} />

      {/* Resistor */}
      <rect x={120} y={40} width={80} height={20} rx={3} fill="#c8a843" stroke="#888" strokeWidth={1} />
      <text x={160} y={55} textAnchor="middle" fill="#fff" fontSize={10}>R 470Ω</text>
      <line x1={45} y1={50} x2={120} y2={50} stroke="#cc8800" strokeWidth={2} />
      <line x1={200} y1={50} x2={275} y2={50} stroke="#cc8800" strokeWidth={2} />
      <line x1={275} y1={50} x2={275} y2={130} stroke="#cc8800" strokeWidth={2} />
      <line x1={45} y1={130} x2={275} y2={130} stroke="#1a1a88" strokeWidth={2} />

      {/* Multimeter probes (parallel to resistor) */}
      <line x1={130} y1={50} x2={130} y2={20} stroke="#ff3333" strokeWidth={2} strokeDasharray="4,2" />
      <line x1={190} y1={50} x2={190} y2={20} stroke="#333" strokeWidth={2} strokeDasharray="4,2" />
      <rect x={140} y={5} width={50} height={20} rx={3} fill="#1a1a2a" stroke="#4488ff" strokeWidth={1.5} />
      <text x={165} y={19} textAnchor="middle" fill="#4488ff" fontSize={9} fontFamily="monospace">3.52V</text>

      {/* Labels */}
      <text x={112} y={18} textAnchor="end" fill="#ff3333" fontSize={8}>COM→</text>
      <text x={198} y={18} textAnchor="start" fill="#ff3333" fontSize={8}>←V</text>
      <text x={160} y={145} textAnchor="middle" fill="#4a6a8a" fontSize={9}>Medición en PARALELO</text>
    </svg>
  </div>
)
