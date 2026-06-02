export interface CircuitNode {
  id: string
  holeIds: Set<string>
  voltage: number
  isGround: boolean
  isPower: boolean
}

export interface Branch {
  id: string
  componentId: string
  componentLabel: string
  fromNode: string
  toNode: string
  current: number
  voltageDrop: number
  power: number
  status: 'ok' | 'warning' | 'over-spec' | 'short'
}

export interface CircuitGraph {
  nodes: Map<string, CircuitNode>
  branches: Branch[]
  voltageSource?: {
    nodePos: string
    nodeNeg: string
    voltage: number
    maxCurrent: number
  }
}

export interface SimulationResult {
  graph: CircuitGraph
  solved: boolean
  errorMessage?: string
  shortCircuit: boolean
  timestamp: number
}

export interface SafetyAlert {
  id: string
  severity: 'info' | 'warning' | 'danger'
  componentId?: string
  message: string
  detail: string
}
