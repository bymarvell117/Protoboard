import type { BoardLayout, ComponentInstance, Wire, CircuitGraph, CircuitNode, Branch } from '../types'
import { COMPONENT_SPECS } from './componentSpecs'

class UnionFind {
  private parent: Map<string, string> = new Map()

  find(x: string): string {
    if (!this.parent.has(x)) this.parent.set(x, x)
    const p = this.parent.get(x)!
    if (p !== x) {
      this.parent.set(x, this.find(p))
    }
    return this.parent.get(x)!
  }

  union(x: string, y: string) {
    const px = this.find(x)
    const py = this.find(y)
    if (px !== py) this.parent.set(px, py)
  }
}

export function buildNetlist(
  layout: BoardLayout,
  components: Record<string, ComponentInstance>,
  wires: Record<string, Wire>,
  voltageSource: { voltage: number; maxCurrent: number },
): CircuitGraph {
  const uf = new UnionFind()

  // Merge holes within same bus group
  for (const [, holeIds] of layout.busGroups) {
    for (let i = 1; i < holeIds.length; i++) {
      uf.union(holeIds[0], holeIds[i])
    }
  }

  // Merge holes connected by wires
  for (const wire of Object.values(wires)) {
    uf.union(wire.fromHole, wire.toHole)
  }

  // Build node map: root → CircuitNode
  const nodeMap = new Map<string, CircuitNode>()
  const getNode = (holeId: string): CircuitNode => {
    const root = uf.find(holeId)
    if (!nodeMap.has(root)) {
      nodeMap.set(root, {
        id: `N${nodeMap.size}`,
        holeIds: new Set(),
        voltage: 0,
        isGround: false,
        isPower: false,
      })
    }
    const node = nodeMap.get(root)!
    node.holeIds.add(holeId)
    return node
  }

  // Populate all holes into their nodes
  for (const [holeId] of layout.holes) {
    getNode(holeId)
  }

  // Identify GND and VCC nodes from power rails
  let gndNode: CircuitNode | null = null
  let vccNode: CircuitNode | null = null

  for (const [holeId, pos] of layout.holes) {
    if (pos.railType === 'top-neg' || pos.railType === 'bot-neg') {
      const n = getNode(holeId)
      n.isGround = true
      n.id = 'GND'
      gndNode = n
    }
    if (pos.railType === 'top-pos' || pos.railType === 'bot-pos') {
      const n = getNode(holeId)
      n.isPower = true
      n.id = 'VCC'
      vccNode = n
    }
  }

  // Build branches from components
  const branches: Branch[] = []
  for (const comp of Object.values(components)) {
    const spec = COMPONENT_SPECS[comp.type]
    if (comp.pinHoles.length < 2) continue

    const fromNode = getNode(comp.pinHoles[0])
    const toNode = getNode(comp.pinHoles[comp.pinHoles.length - 1])

    branches.push({
      id: comp.id,
      componentId: comp.id,
      componentLabel: comp.label,
      fromNode: fromNode.id,
      toNode: toNode.id,
      current: 0,
      voltageDrop: 0,
      power: 0,
      status: 'ok',
    })

    void spec
  }

  const nodes = new Map<string, CircuitNode>()
  for (const node of nodeMap.values()) {
    nodes.set(node.id, node)
  }

  const graph: CircuitGraph = {
    nodes,
    branches,
  }

  if (gndNode && vccNode) {
    graph.voltageSource = {
      nodePos: vccNode.id,
      nodeNeg: gndNode.id,
      voltage: voltageSource.voltage,
      maxCurrent: voltageSource.maxCurrent,
    }
  }

  return graph
}
