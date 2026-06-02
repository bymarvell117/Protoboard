import React from 'react'
import { StepBlock } from '../StepBlock'
import { WarningBlock } from '../WarningBlock'

export const OhmsLaw: React.FC = () => (
  <article className="max-w-2xl mx-auto p-8">
    <h1 className="text-2xl font-bold text-green-400 mb-2">Ley de Ohm</h1>
    <p className="text-gray-500 text-sm mb-8">El fundamento de la electrónica básica</p>

    <section className="mb-8 p-4 bg-gray-900/60 rounded-xl border border-gray-800">
      <div className="text-center space-y-3">
        <div className="text-3xl font-mono text-green-400 font-bold">V = I × R</div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-mono text-blue-400 font-bold">V</div>
            <div className="text-gray-400">Voltaje</div>
            <div className="text-gray-500 text-xs">Volts (V)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono text-yellow-400 font-bold">I</div>
            <div className="text-gray-400">Corriente</div>
            <div className="text-gray-500 text-xs">Amperes (A)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono text-gray-300 font-bold">R</div>
            <div className="text-gray-400">Resistencia</div>
            <div className="text-gray-500 text-xs">Ohms (Ω)</div>
          </div>
        </div>
      </div>
    </section>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Las tres formas de la ley</h2>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { formula: 'V = I × R', use: 'Calcular voltaje' },
          { formula: 'I = V / R', use: 'Calcular corriente' },
          { formula: 'R = V / I', use: 'Calcular resistencia' },
        ].map(f => (
          <div key={f.formula} className="bg-gray-900/50 border border-gray-800 rounded-lg p-3 text-center">
            <div className="font-mono text-green-400 font-bold mb-1">{f.formula}</div>
            <div className="text-xs text-gray-500">{f.use}</div>
          </div>
        ))}
      </div>
    </section>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Ejemplo práctico: LED con resistencia</h2>
      <StepBlock number={1} title="Identifica los valores necesarios">
        Necesitas: voltaje de la fuente (ej. 5V), voltaje de caída del LED (Vf ≈ 2V para LED rojo), y la corriente deseada (20mA = 0.020A).
      </StepBlock>
      <StepBlock number={2} title="Aplica la ley de Ohm">
        <p>El voltaje que cae en la resistencia es:</p>
        <div className="font-mono bg-gray-900 rounded p-2 my-2 text-green-400">
          V_R = V_fuente − V_LED = 5V − 2V = 3V
        </div>
        <p>La resistencia necesaria es:</p>
        <div className="font-mono bg-gray-900 rounded p-2 my-2 text-green-400">
          R = V_R / I = 3V / 0.020A = 150 Ω
        </div>
      </StepBlock>
      <StepBlock number={3} title="Elige el valor comercial más cercano">
        El valor comercial estándar más cercano es <strong className="text-green-400">150Ω o 220Ω</strong>. Usa siempre el valor igual o mayor para no exceder la corriente del LED.
      </StepBlock>
    </section>

    <section className="mb-8">
      <h2 className="text-lg font-bold text-gray-200 mb-3">Potencia eléctrica</h2>
      <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 mb-4">
        <div className="font-mono text-orange-400 text-xl font-bold text-center mb-2">P = V × I</div>
        <p className="text-sm text-gray-400">La potencia (en Watts) es el producto del voltaje por la corriente. También puede expresarse como:</p>
        <div className="font-mono text-sm text-gray-400 mt-2 space-y-1">
          <div>P = I² × R</div>
          <div>P = V² / R</div>
        </div>
      </div>
      <WarningBlock severity="caution" title="Capacidad de los componentes">
        Siempre verifica que la potencia disipada no supere la potencia máxima del componente. Una resistencia de 1/4W (250mW) se destruye si disipa 1W.
      </WarningBlock>
    </section>

    <section>
      <h2 className="text-lg font-bold text-gray-200 mb-3">Prefijos comunes</h2>
      <div className="overflow-hidden rounded-lg border border-gray-800">
        <table className="w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="px-4 py-2 text-left text-gray-400 font-medium">Prefijo</th>
              <th className="px-4 py-2 text-left text-gray-400 font-medium">Símbolo</th>
              <th className="px-4 py-2 text-left text-gray-400 font-medium">Factor</th>
              <th className="px-4 py-2 text-left text-gray-400 font-medium">Ejemplo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {[
              ['Mili', 'm', '× 10⁻³', '20mA = 0.02A'],
              ['Micro', 'µ', '× 10⁻⁶', '100µA = 0.0001A'],
              ['Kilo', 'k', '× 10³', '4.7kΩ = 4700Ω'],
              ['Mega', 'M', '× 10⁶', '1MΩ = 1,000,000Ω'],
            ].map(([p, s, f, e]) => (
              <tr key={p} className="bg-gray-950/40">
                <td className="px-4 py-2 text-gray-300">{p}</td>
                <td className="px-4 py-2 font-mono text-green-400">{s}</td>
                <td className="px-4 py-2 font-mono text-gray-400">{f}</td>
                <td className="px-4 py-2 text-gray-500 text-xs">{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  </article>
)
