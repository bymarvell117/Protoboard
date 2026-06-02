import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { ComponentInstance, ComponentOrientation, ComponentType, HoleState, Wire, WireColor } from '../types'
import { buildBoardLayout } from '../engine/boardGeometry'
import { COMPONENT_SPECS } from '../engine/componentSpecs'

export const BOARD_LAYOUT = buildBoardLayout()

function resolveOccupied(
  type: ComponentType,
  anchorHole: string,
  orientation: ComponentOrientation,
): { occupiedHoles: string[]; pinHoles: string[] } {
  const spec = COMPONENT_SPECS[type]
  const layout = BOARD_LAYOUT
  const anchor = layout.holes.get(anchorHole)
  if (!anchor) return { occupiedHoles: [], pinHoles: [] }

  const pinHoles: string[] = []
  const occupiedHoles: string[] = []

  for (const pin of spec.pinOffsets) {
    let dr = pin.rowDelta
    let dc = pin.colDelta

    if (orientation === 90) { const tmp = dr; dr = dc; dc = -tmp }
    else if (orientation === 180) { dr = -dr; dc = -dc }
    else if (orientation === 270) { const tmp = dr; dr = -dc; dc = tmp }

    const targetRow = String.fromCharCode(anchor.row.charCodeAt(0) + dr)
    const targetCol = anchor.col + dc
    const targetId = `${targetRow}${targetCol}`

    if (layout.holes.has(targetId)) {
      pinHoles.push(targetId)
      occupiedHoles.push(targetId)
    } else {
      pinHoles.push(anchorHole)
      occupiedHoles.push(anchorHole)
    }
  }

  return { occupiedHoles, pinHoles }
}

interface BoardState {
  holes: Record<string, HoleState>
  components: Record<string, ComponentInstance>
  componentOrder: string[]
  wires: Record<string, Wire>
  wireOrder: string[]
  mode: 'select' | 'wire' | 'delete'
  wireInProgress: { fromHole: string; color: WireColor } | null
  selectedComponentId: string | null
  selectedWireColor: WireColor
}

interface BoardActions {
  placeComponent: (type: ComponentType, anchorHole: string, orientation?: ComponentOrientation) => string | null
  removeComponent: (id: string) => void
  moveComponent: (id: string, newAnchor: string) => void
  rotateComponent: (id: string) => void
  updateComponentValue: (id: string, value: number) => void
  updateComponentLabel: (id: string, label: string) => void
  addWire: (fromHole: string, toHole: string, color: WireColor) => void
  removeWire: (id: string) => void
  setMode: (mode: BoardState['mode']) => void
  startWire: (fromHole: string) => void
  finishWire: (toHole: string) => void
  cancelWire: () => void
  selectComponent: (id: string | null) => void
  setWireColor: (color: WireColor) => void
  highlightNet: (holeId: string) => void
  clearHighlights: () => void
  clearBoard: () => void
}

function initHoles(): Record<string, HoleState> {
  const holes: Record<string, HoleState> = {}
  for (const [id] of BOARD_LAYOUT.holes) {
    holes[id] = { id, occupied: false, highlighted: false }
  }
  return holes
}

let compCounter = 0
let wireCounter = 0

export const useBoardStore = create<BoardState & BoardActions>()(
  immer((set, get) => ({
    holes: initHoles(),
    components: {},
    componentOrder: [],
    wires: {},
    wireOrder: [],
    mode: 'select',
    wireInProgress: null,
    selectedComponentId: null,
    selectedWireColor: 'red',

    placeComponent: (type, anchorHole, orientation = 0) => {
      const { occupiedHoles, pinHoles } = resolveOccupied(type, anchorHole, orientation)
      if (occupiedHoles.length === 0) return null

      const state = get()
      for (const h of occupiedHoles) {
        if (state.holes[h]?.occupied) return null
      }

      const spec = COMPONENT_SPECS[type]
      const id = `comp_${++compCounter}`
      const label = `${spec.label[0]}${compCounter}`

      set(draft => {
        draft.components[id] = {
          id, type, anchorHole, orientation,
          value: spec.defaultValue,
          label,
          faulted: false,
          occupiedHoles,
          pinHoles,
        }
        draft.componentOrder.push(id)
        for (const h of occupiedHoles) {
          draft.holes[h].occupied = true
          draft.holes[h].componentId = id
        }
      })
      return id
    },

    removeComponent: (id) => set(draft => {
      const comp = draft.components[id]
      if (!comp) return
      for (const h of comp.occupiedHoles) {
        if (draft.holes[h]) {
          draft.holes[h].occupied = false
          delete draft.holes[h].componentId
          delete draft.holes[h].pinLabel
        }
      }
      delete draft.components[id]
      draft.componentOrder = draft.componentOrder.filter(x => x !== id)
      if (draft.selectedComponentId === id) draft.selectedComponentId = null
    }),

    moveComponent: (id, newAnchor) => {
      const state = get()
      const comp = state.components[id]
      if (!comp) return
      state.removeComponent(id)
      state.placeComponent(comp.type, newAnchor, comp.orientation)
    },

    rotateComponent: (id) => set(draft => {
      const comp = draft.components[id]
      if (!comp) return
      const nextOri: Record<ComponentOrientation, ComponentOrientation> = { 0: 90, 90: 180, 180: 270, 270: 0 }
      const newOri = nextOri[comp.orientation]
      const { occupiedHoles, pinHoles } = resolveOccupied(comp.type, comp.anchorHole, newOri)
      for (const h of comp.occupiedHoles) {
        if (draft.holes[h]) { draft.holes[h].occupied = false; delete draft.holes[h].componentId }
      }
      comp.orientation = newOri
      comp.occupiedHoles = occupiedHoles
      comp.pinHoles = pinHoles
      for (const h of occupiedHoles) {
        if (draft.holes[h]) { draft.holes[h].occupied = true; draft.holes[h].componentId = id }
      }
    }),

    updateComponentValue: (id, value) => set(draft => {
      if (draft.components[id]) draft.components[id].value = value
    }),

    updateComponentLabel: (id, label) => set(draft => {
      if (draft.components[id]) draft.components[id].label = label
    }),

    addWire: (fromHole, toHole, color) => {
      if (fromHole === toHole) return
      const id = `wire_${++wireCounter}`
      set(draft => {
        draft.wires[id] = { id, fromHole, toHole, color }
        draft.wireOrder.push(id)
      })
    },

    removeWire: (id) => set(draft => {
      delete draft.wires[id]
      draft.wireOrder = draft.wireOrder.filter(x => x !== id)
    }),

    setMode: (mode) => set(draft => { draft.mode = mode; draft.wireInProgress = null }),

    startWire: (fromHole) => set(draft => {
      draft.wireInProgress = { fromHole, color: draft.selectedWireColor }
    }),

    finishWire: (toHole) => {
      const state = get()
      if (!state.wireInProgress) return
      const { fromHole, color } = state.wireInProgress
      state.addWire(fromHole, toHole, color)
      set(draft => { draft.wireInProgress = null })
    },

    cancelWire: () => set(draft => { draft.wireInProgress = null }),

    selectComponent: (id) => set(draft => { draft.selectedComponentId = id }),

    setWireColor: (color) => set(draft => { draft.selectedWireColor = color }),

    highlightNet: (holeId) => set(draft => {
      const pos = BOARD_LAYOUT.holes.get(holeId)
      if (!pos) return
      const groupIds = BOARD_LAYOUT.busGroups.get(pos.busGroupId) ?? []
      for (const id of groupIds) {
        if (draft.holes[id]) draft.holes[id].highlighted = true
      }
    }),

    clearHighlights: () => set(draft => {
      for (const h of Object.values(draft.holes)) h.highlighted = false
    }),

    clearBoard: () => set(draft => {
      draft.components = {}
      draft.componentOrder = []
      draft.wires = {}
      draft.wireOrder = []
      draft.selectedComponentId = null
      draft.wireInProgress = null
      for (const h of Object.values(draft.holes)) {
        h.occupied = false
        h.highlighted = false
        delete h.componentId
        delete h.pinLabel
        delete h.netId
      }
    }),
  })),
)
