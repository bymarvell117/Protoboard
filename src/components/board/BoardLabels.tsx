import React from 'react'
import { BOARD_LAYOUT } from '../../store/boardStore'
import { BOARD_HOLE_SPACING } from '../../engine/boardGeometry'

const COLS = 30
const ROWS_TOP = ['a', 'b', 'c', 'd', 'e']
const ROWS_BOT = ['f', 'g', 'h', 'i', 'j']

export const BoardLabels: React.FC = () => {
  const labels: React.ReactNode[] = []

  // Column numbers
  for (let c = 1; c <= COLS; c += 5) {
    const hole = BOARD_LAYOUT.holes.get(`a${c}`)
    if (hole) {
      labels.push(
        <text key={`col-${c}`} x={hole.x} y={hole.y - 50} textAnchor="middle"
          fill="#4a6a4a" fontSize={9} fontFamily="JetBrains Mono, monospace">{c}</text>
      )
    }
  }

  // Row letters
  for (const row of [...ROWS_TOP, ...ROWS_BOT]) {
    const hole = BOARD_LAYOUT.holes.get(`${row}1`)
    if (hole) {
      labels.push(
        <text key={`row-${row}`} x={hole.x - 26} y={hole.y + 4} textAnchor="middle"
          fill="#4a6a4a" fontSize={10} fontFamily="JetBrains Mono, monospace"
          fontWeight="600">{row.toUpperCase()}</text>
      )
    }
  }

  // Power rail labels
  const railLabels = [
    { id: 'top-pos_1', label: '+', color: '#cc4444' },
    { id: 'top-neg_1', label: '−', color: '#4466cc' },
    { id: 'bot-pos_1', label: '+', color: '#cc4444' },
    { id: 'bot-neg_1', label: '−', color: '#4466cc' },
  ]
  for (const rl of railLabels) {
    const h = BOARD_LAYOUT.holes.get(rl.id)
    if (h) {
      labels.push(
        <text key={`rail-${rl.id}`} x={h.x - 26} y={h.y + 4} textAnchor="middle"
          fill={rl.color} fontSize={12} fontWeight="700">{rl.label}</text>
      )
    }
  }

  void BOARD_HOLE_SPACING

  return <g>{labels}</g>
}
