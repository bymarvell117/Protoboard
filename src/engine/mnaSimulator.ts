import type { CircuitGraph, SimulationResult } from '../types'
import { COMPONENT_SPECS } from './componentSpecs'

function gaussianElimination(A: number[][], b: number[]): number[] | null {
  const n = A.length
  const M = A.map((row, i) => [...row, b[i]])

  for (let col = 0; col < n; col++) {
    let maxRow = col
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[maxRow][col])) maxRow = r
    }
    ;[M[col], M[maxRow]] = [M[maxRow], M[col]]

    if (Math.abs(M[col][col]) < 1e-12) return null

    for (let r = col + 1; r < n; r++) {
      const factor = M[r][col] / M[col][col]
      for (let c = col; c <= n; c++) {
        M[r][c] -= factor * M[col][c]
      }
    }
  }

  const x = new Array(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    x[i] = M[i][n]
    for (let j = i + 1; j < n; j++) {
      x[i] -= M[i][j] * x[j]
    }
    x[i] /= M[i][i]
  }
  return x
}

export function simulate(
  graph: CircuitGraph,
  components: Record<string, { type: string; value: number }>,
): SimulationResult {
  const { nodes, branches, voltageSource } = graph

  if (!voltageSource) {
    return {
      graph,
      solved: false,
      errorMessage: 'No hay fuente de voltaje conectada a los rieles de alimentación',
      shortCircuit: false,
      timestamp: Date.now(),
    }
  }

  if (branches.length === 0) {
    return {
      graph,
      solved: false,
      errorMessage: 'No hay componentes conectados en el circuito',
      shortCircuit: false,
      timestamp: Date.now(),
    }
  }

  const nodeList = Array.from(nodes.values()).filter(n => !n.isGround)
  const nodeIndex = new Map<string, number>()
  nodeList.forEach((n, i) => nodeIndex.set(n.id, i))

  const n = nodeList.length
  if (n === 0) {
    return { graph, solved: false, errorMessage: 'Circuito sin nodos', shortCircuit: false, timestamp: Date.now() }
  }

  const G = Array.from({ length: n }, () => new Array(n).fill(0))
  const I = new Array(n).fill(0)

  let shortCircuit = false

  for (const branch of branches) {
    const comp = components[branch.componentId]
    if (!comp) continue

    const spec = COMPONENT_SPECS[comp.type as keyof typeof COMPONENT_SPECS]
    if (!spec) continue

    const fromIdx = branch.fromNode === 'GND' ? -1 : nodeIndex.get(branch.fromNode) ?? -1
    const toIdx = branch.toNode === 'GND' ? -1 : nodeIndex.get(branch.toNode) ?? -1

    let conductance = 0

    if (spec.model.kind === 'resistor') {
      const R = comp.value > 0 ? comp.value : 1000
      conductance = 1 / R
    } else if (spec.model.kind === 'led' || spec.model.kind === 'diode') {
      const Vf = spec.model.kind === 'led' ? spec.model.forwardVoltage : spec.model.forwardVoltage
      conductance = 1 / (Vf + 10)
    } else if (spec.model.kind === 'wire-bridge') {
      conductance = 1000
    } else if (spec.model.kind === 'capacitor') {
      conductance = 1e-9
    } else if (spec.model.kind === 'transistor') {
      conductance = 1 / 100
    } else if (spec.model.kind === 'voltage-source') {
      conductance = 1000
    }

    if (fromIdx >= 0 && toIdx >= 0) {
      G[fromIdx][fromIdx] += conductance
      G[toIdx][toIdx] += conductance
      G[fromIdx][toIdx] -= conductance
      G[toIdx][fromIdx] -= conductance
    } else if (fromIdx >= 0) {
      G[fromIdx][fromIdx] += conductance
    } else if (toIdx >= 0) {
      G[toIdx][toIdx] += conductance
    }
  }

  // Stamp voltage source (VCC node stamped with voltage)
  const vccIdx = nodeIndex.get(voltageSource.nodePos) ?? -1
  if (vccIdx >= 0) {
    G[vccIdx][vccIdx] += 1e9
    I[vccIdx] += voltageSource.voltage * 1e9
  }

  const solution = gaussianElimination(G, I)
  if (!solution) {
    return { graph, solved: false, errorMessage: 'Circuito sin solución (verifica conexiones)', shortCircuit: false, timestamp: Date.now() }
  }

  // Apply voltages to nodes
  for (const node of nodes.values()) {
    if (node.isGround) { node.voltage = 0; continue }
    const idx = nodeIndex.get(node.id) ?? -1
    node.voltage = idx >= 0 ? solution[idx] : 0
  }

  let totalCurrent = 0

  // Compute branch values
  for (const branch of branches) {
    const fromNode = nodes.get(branch.fromNode)
    const toNode = nodes.get(branch.toNode)
    const vFrom = fromNode?.voltage ?? 0
    const vTo = toNode?.voltage ?? 0
    branch.voltageDrop = Math.abs(vFrom - vTo)

    const comp = components[branch.componentId]
    if (!comp) continue
    const spec = COMPONENT_SPECS[comp.type as keyof typeof COMPONENT_SPECS]
    if (!spec) continue

    if (spec.model.kind === 'resistor') {
      const R = comp.value > 0 ? comp.value : 1000
      branch.current = branch.voltageDrop / R
    } else if (spec.model.kind === 'led') {
      branch.current = Math.max(0, (branch.voltageDrop - spec.model.forwardVoltage) / 10)
    } else if (spec.model.kind === 'diode') {
      branch.current = Math.max(0, (branch.voltageDrop - spec.model.forwardVoltage) / 5)
    } else if (spec.model.kind === 'wire-bridge') {
      branch.current = branch.voltageDrop * 1000
    } else {
      branch.current = branch.voltageDrop / 100
    }

    branch.power = branch.voltageDrop * branch.current
    totalCurrent += branch.current

    const maxA = spec.maxRatings.maxAmps
    const maxW = spec.maxRatings.maxWatts
    const maxV = spec.maxRatings.maxVolts

    if (branch.current > maxA * 1.1 || branch.power > maxW * 1.1 || branch.voltageDrop > maxV * 1.1) {
      branch.status = 'over-spec'
    } else if (branch.current > maxA * 0.8 || branch.power > maxW * 0.8) {
      branch.status = 'warning'
    } else {
      branch.status = 'ok'
    }
  }

  if (totalCurrent > voltageSource.maxCurrent * 1.5) {
    shortCircuit = true
  }

  return {
    graph,
    solved: true,
    shortCircuit,
    timestamp: Date.now(),
  }
}
