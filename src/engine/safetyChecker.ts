import type { SimulationResult, SafetyAlert, ComponentInstance } from '../types'
import { COMPONENT_SPECS } from './componentSpecs'

export function checkSafety(
  result: SimulationResult,
  components: Record<string, ComponentInstance>,
): SafetyAlert[] {
  const alerts: SafetyAlert[] = []

  if (!result.solved) return alerts

  if (result.shortCircuit) {
    alerts.push({
      id: 'short-circuit',
      severity: 'danger',
      message: 'CORTOCIRCUITO DETECTADO',
      detail: 'La corriente total supera la capacidad de la fuente. Verifica las conexiones.',
    })
  }

  for (const branch of result.graph.branches) {
    const comp = components[branch.componentId]
    if (!comp) continue
    const spec = COMPONENT_SPECS[comp.type]
    if (!spec) continue

    if (branch.status === 'over-spec') {
      alerts.push({
        id: `over-${comp.id}`,
        severity: 'danger',
        componentId: comp.id,
        message: `${comp.label} FUERA DE ESPECIFICACIÓN`,
        detail: `${(branch.current * 1000).toFixed(1)} mA / ${(branch.power * 1000).toFixed(1)} mW — máx: ${spec.maxRatings.maxAmps * 1000} mA, ${spec.maxRatings.maxWatts * 1000} mW`,
      })
    } else if (branch.status === 'warning') {
      alerts.push({
        id: `warn-${comp.id}`,
        severity: 'warning',
        componentId: comp.id,
        message: `${comp.label} cerca del límite`,
        detail: `${(branch.current * 1000).toFixed(1)} mA — operando al ${Math.round((branch.current / spec.maxRatings.maxAmps) * 100)}% de la capacidad`,
      })
    }

    // LED without current-limiting resistor warning
    if (comp.type === 'led') {
      const hasResistor = Object.values(components).some(c => {
        if (c.type !== 'resistor') return false
        return c.pinHoles.some(h => comp.pinHoles.includes(h))
      })
      if (!hasResistor && branch.current > 0.001) {
        alerts.push({
          id: `led-no-r-${comp.id}`,
          severity: 'warning',
          componentId: comp.id,
          message: `${comp.label}: Sin resistencia limitadora`,
          detail: 'Los LEDs requieren una resistencia en serie para limitar la corriente y no quemarse.',
        })
      }
    }

    // Transistor over current
    if ((comp.type === 'transistor-npn' || comp.type === 'transistor-pnp') && spec.model.kind === 'transistor') {
      if (branch.current > spec.model.maxIc) {
        alerts.push({
          id: `transistor-ic-${comp.id}`,
          severity: 'danger',
          componentId: comp.id,
          message: `${comp.label}: Corriente de colector excesiva`,
          detail: `Ic = ${(branch.current * 1000).toFixed(1)} mA supera el máximo de ${spec.model.maxIc * 1000} mA`,
        })
      }
    }
  }

  return alerts
}
