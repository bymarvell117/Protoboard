import { useEffect } from 'react'
import { useBoardStore, BOARD_LAYOUT } from '../store/boardStore'
import { useCircuitStore } from '../store/circuitStore'
import { buildNetlist } from '../engine/netlistBuilder'
import { simulate } from '../engine/mnaSimulator'
import { checkSafety } from '../engine/safetyChecker'

export function useSimulation() {
  const components = useBoardStore(s => s.components)
  const wires = useBoardStore(s => s.wires)
  const voltage = useCircuitStore(s => s.voltage)
  const maxCurrent = useCircuitStore(s => s.maxCurrent)
  const setResult = useCircuitStore(s => s.setResult)
  const setSimulating = useCircuitStore(s => s.setSimulating)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(components).length === 0) {
        useCircuitStore.getState().clearResult()
        return
      }
      setSimulating(true)
      try {
        const graph = buildNetlist(BOARD_LAYOUT, components, wires, { voltage, maxCurrent })
        const result = simulate(graph, components)
        const alerts = checkSafety(result, components)
        setResult(result, alerts)
      } catch (e) {
        console.error('Simulation error:', e)
        setSimulating(false)
      }
    }, 200)
    return () => clearTimeout(timer)
  }, [components, wires, voltage, maxCurrent])
}
