import React from 'react'
import { useBoardStore, BOARD_LAYOUT } from '../../store/boardStore'

const WIRE_COLORS: Record<string, string> = {
  red: '#ff3333',
  black: '#333333',
  yellow: '#ffdd00',
  green: '#00cc44',
  blue: '#4488ff',
  white: '#eeeeee',
  orange: '#ff8800',
}

export const WireLayer: React.FC = () => {
  const wires = useBoardStore(s => s.wires)
  const wireOrder = useBoardStore(s => s.wireOrder)
  const removeWire = useBoardStore(s => s.removeWire)
  const mode = useBoardStore(s => s.mode)

  return (
    <g>
      {wireOrder.map(id => {
        const wire = wires[id]
        if (!wire) return null
        const from = BOARD_LAYOUT.holes.get(wire.fromHole)
        const to = BOARD_LAYOUT.holes.get(wire.toHole)
        if (!from || !to) return null

        const color = WIRE_COLORS[wire.color] ?? '#888'

        const dx = to.x - from.x
        const dy = to.y - from.y

        const cpx1 = from.x + dx * 0.1
        const cpy1 = from.y - Math.abs(dx) * 0.3
        const cpx2 = to.x - dx * 0.1
        const cpy2 = to.y - Math.abs(dx) * 0.3
        const d = `M ${from.x} ${from.y} C ${cpx1} ${cpy1} ${cpx2} ${cpy2} ${to.x} ${to.y}`

        return (
          <g key={id}>
            <path d={d} fill="none" stroke={color} strokeWidth={3.5}
              strokeLinecap="round" opacity={0.9}
              style={{ cursor: mode === 'delete' ? 'not-allowed' : 'default' }}
              onClick={() => mode === 'delete' && removeWire(id)}
            />
            <path d={d} fill="none" stroke="rgba(255,255,255,0.15)"
              strokeWidth={1} strokeLinecap="round" />
          </g>
        )
      })}
    </g>
  )
}
