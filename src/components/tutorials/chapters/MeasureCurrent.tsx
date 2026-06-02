import React from 'react'
import { StepBlock } from '../StepBlock'
import { WarningBlock } from '../WarningBlock'

export const MeasureCurrent: React.FC = () => (
  <article className="max-w-2xl mx-auto p-8">
    <h1 className="text-2xl font-bold text-yellow-400 mb-2">Cómo medir corriente (amperaje)</h1>
    <p className="text-gray-500 text-sm mb-8">Con multímetro digital — medición en serie</p>

    <WarningBlock severity="danger" title="Medición en SERIE — muy importante">
      La corriente se mide poniendo el multímetro EN SERIE en el circuito. El multímetro en modo amperímetro tiene resistencia casi cero. Si lo conectas en paralelo como si fuera voltímetro, causarás un CORTOCIRCUITO que puede quemar el fusible del multímetro o dañarlo permanentemente.
    </WarningBlock>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Pasos para medir corriente DC</h2>
      <StepBlock number={1} title="Elige el jack correcto para la corriente">
        <p>Los multímetros tienen dos jacks para corriente:</p>
        <ul className="mt-2 space-y-1 list-disc list-inside text-gray-400">
          <li>Jack <code className="bg-gray-800 px-1 rounded">mA / µA</code> — para corrientes menores a 200–500mA. Tiene fusible interno.</li>
          <li>Jack <code className="bg-gray-800 px-1 rounded">10A / 20A</code> — para corrientes altas. <strong className="text-red-400">Generalmente sin fusible.</strong></li>
        </ul>
        <p className="mt-2">Si no sabes la corriente aproximada, empieza siempre por el rango de 10A.</p>
      </StepBlock>
      <StepBlock number={2} title='Selecciona "DC mA" o "DC A"'>
        Gira el selector al modo <strong className="text-green-400">DCA</strong> o <code className="bg-gray-800 px-1 rounded font-mono">A─</code>. Elige el rango apropiado.
      </StepBlock>
      <StepBlock number={3} title="Abre el circuito en el punto de medición">
        Debes interrumpir (abrir) el circuito en el punto donde quieres medir. Desconecta un cable o levanta un pin de un componente.
      </StepBlock>
      <StepBlock number={4} title="Inserta el multímetro en serie">
        Conecta la punta <strong className="text-red-400">roja</strong> al lado que viene de la fuente (más positivo) y la punta <strong className="text-gray-400">negra</strong> al lado que va hacia la carga.
      </StepBlock>
      <StepBlock number={5} title="Lee la medición">
        El display muestra la corriente. Si el valor es menor a 2mA, cambia al rango mA para mayor precisión.
      </StepBlock>
    </section>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-3">Diagrama de conexión</h2>
      <CurrentMeasureDiagram />
    </section>

    <section>
      <h2 className="text-lg font-bold text-gray-200 mb-4">Corrientes típicas de referencia</h2>
      <div className="overflow-hidden rounded-lg border border-gray-800">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="px-4 py-2 text-left text-gray-400">Dispositivo</th>
              <th className="px-4 py-2 text-left text-gray-400">Corriente típica</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {[
              ['LED estándar', '5–30 mA'],
              ['Arduino (activo)', '40–50 mA'],
              ['Servo motor (idle)', '6–10 mA'],
              ['Servo motor (carga)', '100–500 mA'],
              ['Motor DC pequeño', '50–200 mA'],
              ['ESP32 WiFi TX', '160–240 mA'],
            ].map(([dev, cur]) => (
              <tr key={dev} className="bg-gray-950/40">
                <td className="px-4 py-2 text-gray-300">{dev}</td>
                <td className="px-4 py-2 font-mono text-yellow-400">{cur}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  </article>
)

const CurrentMeasureDiagram: React.FC = () => (
  <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
    <svg viewBox="0 0 320 160" width="100%" className="max-w-sm mx-auto block">
      {/* Battery */}
      <rect x={15} y={60} width={40} height={40} rx={4} fill="#2a2a1a" stroke="#cc8800" strokeWidth={2} />
      <text x={35} y={85} textAnchor="middle" fill="#cc8800" fontSize={11} fontWeight="bold">5V</text>

      {/* Top wire from battery */}
      <line x1={35} y1={60} x2={35} y2={35} stroke="#ff3333" strokeWidth={2} />
      <line x1={35} y1={35} x2={110} y2={35} stroke="#ff3333" strokeWidth={2} />

      {/* Multimeter in series */}
      <rect x={110} y={22} width={60} height={26} rx={4} fill="#1a1a2a" stroke="#ffc940" strokeWidth={2} />
      <text x={140} y={39} textAnchor="middle" fill="#ffc940" fontSize={9} fontFamily="monospace">18.5mA</text>
      <text x={140} y={16} textAnchor="middle" fill="#ffc940" fontSize={8}>⮀ AMPERÍMETRO</text>

      {/* Continue wire after meter */}
      <line x1={170} y1={35} x2={240} y2={35} stroke="#ff3333" strokeWidth={2} />

      {/* LED */}
      <polygon points="240,28 240,42 255,35" fill="#ff4444" stroke="#ff8888" strokeWidth={1} />
      <line x1={255} y1={28} x2={255} y2={42} stroke="#ff8888" strokeWidth={2} />
      <line x1={255} y1={35} x2={275} y2={35} stroke="#cc4444" strokeWidth={2} />

      {/* Resistor */}
      <rect x={275} y={27} width={35} height={16} rx={3} fill="#c8a843" stroke="#888" strokeWidth={1} />
      <text x={292} y={38} textAnchor="middle" fill="#fff" fontSize={8}>220Ω</text>
      <line x1={310} y1={35} x2={310} y2={120} stroke="#333" strokeWidth={2} />
      <line x1={35} y1={100} x2={35} y2={120} stroke="#333" strokeWidth={2} />
      <line x1={35} y1={120} x2={310} y2={120} stroke="#333" strokeWidth={2} />

      <text x={160} y={145} textAnchor="middle" fill="#4a6a8a" fontSize={9}>Medición en SERIE — circuito interrumpido</text>
    </svg>
  </div>
)
