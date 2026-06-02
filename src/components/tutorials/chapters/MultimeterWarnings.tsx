import React from 'react'
import { WarningBlock } from '../WarningBlock'

export const MultimeterWarnings: React.FC = () => (
  <article className="max-w-2xl mx-auto p-8">
    <h1 className="text-2xl font-bold text-red-400 mb-2">Cuándo el multímetro corre peligro</h1>
    <p className="text-gray-500 text-sm mb-8">Errores comunes que destruyen multímetros económicos</p>

    <WarningBlock severity="destroys-meter" title="1. Medir corriente con las puntas en V/Ω">
      Si el selector está en modo amperímetro (A) pero las puntas están en los jacks V/Ω, al conectarlo en paralelo crearás un cortocircuito. Puede fundir el fusible interno, quemar una pista interna o destruir completamente el multímetro.
      <div className="mt-2 font-bold">Regla: cuando uses el jack de corriente, SIEMPRE pon el selector en A.</div>
    </WarningBlock>

    <WarningBlock severity="destroys-meter" title="2. Puntas en el jack de 10A midiendo mA">
      El jack de 10A generalmente NO tiene fusible en multímetros económicos. Si intentas medir una corriente pequeña pero cometiste un error de conexión y hay más corriente de lo esperado, no hay protección. Resultado: destrucción inmediata.
      <div className="mt-2">Usa siempre el jack de mA para corrientes menores a 500mA, que sí tiene fusible.</div>
    </WarningBlock>

    <WarningBlock severity="destroys-meter" title="3. Medir corriente en paralelo (como voltaje)">
      Un amperímetro tiene resistencia casi cero. Si lo conectas en paralelo a una batería o fuente, la corriente que circulará es enorme (V/R ≈ 9V/0.01Ω = 900A). Esto funde el fusible en microsegundos — y si no hay fusible, destruye el instrumento.
    </WarningBlock>

    <WarningBlock severity="danger" title="4. Exceder el rango de voltaje">
      Cada multímetro tiene un voltaje máximo de entrada (CAT rating). Un multímetro económico puede tener CAT II 300V. Medirlo en una línea industrial de 600V puede causar un arco eléctrico y dañar el instrumento o provocar lesiones.
    </WarningBlock>

    <WarningBlock severity="danger" title="5. Medir AC con selector en DC (o viceversa)">
      El multímetro no se destruye inmediatamente, pero la lectura será incorrecta. Un circuito de AC interpretado como DC puede llevar a decisiones peligrosas. Algunos multímetros económicos sí se dañan si se aplica voltaje AC alto al modo DC.
    </WarningBlock>

    <WarningBlock severity="caution" title="6. Olvidar cambiar el jack después de medir corriente">
      Este es el error más frecuente. Mediste corriente, las puntas quedaron en el jack de corriente (que tiene casi 0Ω de resistencia interna). La próxima vez que conectes las puntas para medir voltaje en ese mismo jack, causas un cortocircuito.
      <div className="mt-2 font-bold">Hábito: al terminar de medir corriente, mueve SIEMPRE las puntas al jack V/Ω.</div>
    </WarningBlock>

    <WarningBlock severity="caution" title="7. Medir resistencia con el circuito energizado">
      El multímetro aplica su propia corriente de prueba para medir resistencia. Si hay voltaje externo en el circuito, interfiere con la medición y puede dañar el circuito de medición del instrumento.
    </WarningBlock>

    <section className="mt-8">
      <h2 className="text-lg font-bold text-gray-200 mb-4">Tabla de referencia rápida</h2>
      <div className="overflow-hidden rounded-lg border border-gray-800">
        <table className="w-full text-xs">
          <thead className="bg-gray-900">
            <tr>
              <th className="px-3 py-2 text-left text-gray-400">Qué medir</th>
              <th className="px-3 py-2 text-left text-gray-400">Jack punta roja</th>
              <th className="px-3 py-2 text-left text-gray-400">Selector</th>
              <th className="px-3 py-2 text-left text-gray-400">Conexión</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {[
              ['Voltaje DC', 'V/Ω', 'V─ o VDC', 'Paralelo'],
              ['Voltaje AC', 'V/Ω', 'V~ o VAC', 'Paralelo'],
              ['Corriente <500mA', 'mA/µA', 'A─ o DCA', 'Serie'],
              ['Corriente <10A', '10A/20A', 'A─ o DCA', 'Serie'],
              ['Resistencia', 'V/Ω', 'Ω', 'Directo (sin alimentar)'],
              ['Diodo', 'V/Ω', '⊣ diodo', 'Directo'],
              ['Continuidad', 'V/Ω', '))) buzzer', 'Directo'],
            ].map(([m, j, s, c]) => (
              <tr key={m} className="bg-gray-950/40">
                <td className="px-3 py-2 text-gray-300">{m}</td>
                <td className="px-3 py-2 font-mono text-green-400">{j}</td>
                <td className="px-3 py-2 font-mono text-blue-400">{s}</td>
                <td className="px-3 py-2 text-gray-400">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="mt-8 p-4 bg-green-950/30 border border-green-800/50 rounded-xl">
      <h2 className="text-base font-bold text-green-400 mb-2">Regla de oro</h2>
      <p className="text-sm text-gray-300">
        Antes de conectar las puntas a cualquier circuito: <strong>verifica que el jack, el selector y el modo coincidan con lo que vas a medir</strong>.
        30 segundos de verificación pueden salvar un instrumento de $30–300 USD.
      </p>
    </section>
  </article>
)
