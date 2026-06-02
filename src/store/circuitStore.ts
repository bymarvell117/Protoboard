import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { SimulationResult, SafetyAlert } from '../types'

interface CircuitState {
  voltage: number
  maxCurrent: number
  lastResult: SimulationResult | null
  alerts: SafetyAlert[]
  isSimulating: boolean
}

interface CircuitActions {
  setVoltage: (v: number) => void
  setMaxCurrent: (a: number) => void
  setResult: (result: SimulationResult, alerts: SafetyAlert[]) => void
  setSimulating: (v: boolean) => void
  clearResult: () => void
}

export const useCircuitStore = create<CircuitState & CircuitActions>()(
  immer(set => ({
    voltage: 5,
    maxCurrent: 1,
    lastResult: null,
    alerts: [],
    isSimulating: false,

    setVoltage: (v) => set(d => { d.voltage = v }),
    setMaxCurrent: (a) => set(d => { d.maxCurrent = a }),
    setResult: (result, alerts) => set(d => { d.lastResult = result; d.alerts = alerts; d.isSimulating = false }),
    setSimulating: (v) => set(d => { d.isSimulating = v }),
    clearResult: () => set(d => { d.lastResult = null; d.alerts = [] }),
  })),
)
