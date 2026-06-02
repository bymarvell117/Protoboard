import React from 'react'
import { StepBlock } from '../StepBlock'
import { WarningBlock } from '../WarningBlock'

export const MeasureResistance: React.FC = () => (
  <article className="max-w-2xl mx-auto p-8">
    <h1 className="text-2xl font-bold text-gray-300 mb-2">Cómo medir resistencia</h1>
    <p className="text-gray-500 text-sm mb-8">Con multímetro digital — componente sin alimentación</p>

    <WarningBlock severity="danger" title="Apaga el circuito antes de medir resistencia">
      Nunca midas resistencia con el circuito energizado. El multímetro aplica su propia pequeña corriente de prueba para medir. Si hay voltaje externo, los resultados serán incorrectos y podrías dañar el multímetro.
    </WarningBlock>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Pasos para medir resistencia</h2>
      <StepBlock number={1} title="Apaga y descarga el circuito">
        Desconecta la fuente de alimentación. Si hay capacitores en el circuito, espera unos segundos para que se descarguen.
      </StepBlock>
      <StepBlock number={2} title='Selecciona modo Ohms (Ω)'>
        Gira el selector al símbolo <code className="bg-gray-800 px-1 rounded font-mono">Ω</code>. Si no es autorange, empieza por el rango mayor.
      </StepBlock>
      <StepBlock number={3} title="Desconecta el componente del circuito">
        Para obtener una lectura precisa, el componente debe estar desconectado del circuito o al menos un pin debe estar sin conexión. Las rutas paralelas a través de otros componentes afectan la lectura.
      </StepBlock>
      <StepBlock number={4} title="Toca los terminales del componente">
        Coloca una punta en cada terminal del componente. La polaridad no importa para resistores.
      </StepBlock>
      <StepBlock number={5} title="Lee el valor">
        El display muestra la resistencia en Ω, kΩ o MΩ. Un valor de <code className="bg-gray-800 px-1">OL</code> (Overload) en el rango más alto indica circuito abierto o resistencia mayor al rango.
      </StepBlock>
    </section>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Código de colores de resistencias</h2>
      <div className="overflow-hidden rounded-lg border border-gray-800">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="px-3 py-2 text-left text-gray-400">Color</th>
              <th className="px-3 py-2 text-left text-gray-400">Valor</th>
              <th className="px-3 py-2 text-left text-gray-400">Multiplicador</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {[
              ['#000', 'Negro', '0', '×1'],
              ['#8B4513', 'Marrón', '1', '×10'],
              ['#ff2200', 'Rojo', '2', '×100'],
              ['#ff8800', 'Naranja', '3', '×1k'],
              ['#ffdd00', 'Amarillo', '4', '×10k'],
              ['#22aa22', 'Verde', '5', '×100k'],
              ['#4466ff', 'Azul', '6', '×1M'],
              ['#9933cc', 'Violeta', '7', '×10M'],
              ['#888888', 'Gris', '8', '—'],
              ['#ffffff', 'Blanco', '9', '—'],
            ].map(([color, name, val, mult]) => (
              <tr key={name} className="bg-gray-950/40">
                <td className="px-3 py-2 flex items-center gap-2">
                  <div className="w-6 h-4 rounded" style={{ backgroundColor: color, border: '1px solid #444' }} />
                  <span className="text-gray-300 text-xs">{name}</span>
                </td>
                <td className="px-3 py-2 font-mono text-gray-300">{val}</td>
                <td className="px-3 py-2 font-mono text-gray-500 text-xs">{mult}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section>
      <h2 className="text-lg font-bold text-gray-200 mb-3">Verificar un componente semiconduct.</h2>
      <div className="space-y-3 text-sm text-gray-400">
        <div className="bg-gray-900/50 border border-gray-800 rounded p-3">
          <div className="font-bold text-gray-300 mb-1">Diodo / LED</div>
          Usa el modo diodo (símbolo ➜). En dirección directa muestra ~0.4–0.7V (diodo de silicio) o ~1.8–3.3V (LED). En dirección inversa muestra OL. Si muestra 0 en ambas direcciones → cortocircuito. Si muestra OL en ambas → circuito abierto (dañado).
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded p-3">
          <div className="font-bold text-gray-300 mb-1">Transistor</div>
          Mide B-E y B-C como si fueran diodos. Un NPN en buen estado muestra ~0.6V en dirección directa (base positiva). Mide C-E: debe mostrar OL cuando está en corte.
        </div>
      </div>
    </section>
  </article>
)
